import { strict as assert } from "node:assert";
import { readdir, readFile } from "node:fs/promises";
import { test } from "node:test";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const raiz = new URL("../", import.meta.url);
const leer = ruta => readFile(new URL(ruta.replace("systems/masacre/", ""), raiz), "utf8");
const idiomas = {
  es: JSON.parse(await leer("lang/es.json")),
  en: JSON.parse(await leer("lang/en.json"))
};

const registros = [];
const hooks = new Map();
const mensajes = [];
const avisos = [];
const precargadas = [];
let dado = 4;
let idioma = "es";

// Solo se exponen API con espacio de nombres: ni globales antiguos ni appv1.
class Documento {
  constructor(datos = {}) {
    Object.assign(this, datos);
  }

  prepareDerivedData() {}
  async _preCreate() {}
  _onCreate() {}

  updateSource(cambios) {
    this.origen = cambios;
  }

  async update(cambios) {
    for (const [ruta, valor] of Object.entries(cambios)) {
      const partes = ruta.split(".");
      const campo = partes.pop();
      partes.reduce((objeto, clave) => objeto[clave], this)[campo] = valor;
    }
    return this;
  }
}

class Aplicacion {
  static DEFAULT_OPTIONS = {};

  constructor(documento) {
    this.document = documento;
  }

  async _prepareContext() {
    return { document: this.document, editable: true, rootId: "app-1" };
  }

  async _onRender() {}
  _onClose() {}
  _toggleDisabled() {}
}

class FichaActor extends Aplicacion {}
class FichaObjeto extends Aplicacion {}

class Combate extends Documento {
  iniciativas = [];
  reinicios = 0;

  async _onStartRound() {}

  async resetAll() {
    this.reinicios++;
  }

  async setInitiative(id, valor) {
    this.iniciativas.push([id, valor]);
  }
}

class Roll {
  static validate = formula => /^[\dd+ ]+$/.test(formula);

  constructor(formula) {
    this.formula = formula;
  }

  async evaluate() {
    this.total = dado;
    return this;
  }
}

const localizar = clave => {
  const texto = clave.split(".").reduce((nivel, parte) => nivel?.[parte], idiomas[idioma]);
  assert.equal(typeof texto, "string", `Falta el texto ${clave} en ${idioma}`);
  return texto;
};

Math.clamp ??= (n, min, max) => Math.min(Math.max(n, min), max);
globalThis.Handlebars = require("handlebars");
Handlebars.registerHelper("localize", clave => localizar(clave));
Handlebars.registerHelper("checked", valor => valor ? "checked" : "");
Handlebars.registerHelper("disabled", valor => valor ? "disabled" : "");

globalThis.foundry = {
  abstract: { TypeDataModel: class {} },
  data: { fields: {} },
  applications: {
    api: {
      HandlebarsApplicationMixin: Base => class extends Base {},
      DialogV2: { confirm: async () => true }
    },
    sheets: { ActorSheetV2: FichaActor, ItemSheetV2: FichaObjeto },
    apps: {
      DocumentSheetConfig: {
        registerSheet: (...args) => registros.push(args),
        unregisterSheet: () => {}
      }
    },
    handlebars: {
      loadTemplates: async rutas => {
        precargadas.push(...rutas);
      },
      renderTemplate: async (ruta, datos) => Handlebars.compile(await leer(ruta))(datos)
    },
    ux: { TextEditor: { implementation: { enrichHTML: async html => html } } }
  },
  utils: {
    escapeHTML: texto => texto.replaceAll("&", "&amp;").replaceAll("<", "&lt;"),
    fromUuid: async uuid => globalThis.actores[uuid] ?? null
  },
  documents: {
    Actor: Documento,
    Item: Documento,
    Combat: Combate,
    ChatMessage: {
      getSpeaker: ({ actor }) => ({ actor: actor.id, token: actor.token?.id }),
      create: async datos => {
        assert.equal(datos.type, undefined);
        assert.equal(datos.style, 0);
        mensajes.push(datos);
        return datos;
      }
    }
  },
  dice: { Roll }
};
globalThis.actores = {};
globalThis.Hooks = {
  once: (nombre, funcion) => hooks.set(nombre, funcion),
  on: (nombre, funcion) => hooks.set(nombre, funcion)
};
globalThis.CONFIG = { debug: {}, Actor: {}, Item: {}, Combat: {} };
globalThis.CONST = { CHAT_MESSAGE_STYLES: { OTHER: 0 } };
globalThis.ui = { notifications: { info: html => avisos.push(html), error: html => avisos.push(html) } };
globalThis.game = {
  user: { id: "usuario", isGM: true },
  i18n: {
    localize: localizar,
    format: (clave, datos) => localizar(clave).replace(/\{(\w+)\}/g, (_, campo) => datos[campo])
  },
  items: [],
  packs: [],
  combat: null
};

await import("../masacre.js");
hooks.get("init")();
for (const ruta of precargadas) Handlebars.registerPartial(ruta, Handlebars.compile(await leer(ruta)));

const { MasacreItem } = await import("../modules/objects/MasacreItem.mjs");
const { MasacreActor } = await import("../modules/objects/MasacreActor.mjs");
const { MasacreCombat } = await import("../modules/objects/MasacreCombat.mjs");
const { realizarTiradas } = await import("../modules/realizarTiradas.js");
const { aplicarBajas } = await import("../modules/bajas.mjs");

const objeto = (type, system, datos = {}) => new MasacreItem({
  id: `${type}-id`, name: `Un ${type}`, img: "x.png", type, system: { description: "<p>Texto</p>", ...system }, ...datos
});

function documentoDe(tipo) {
  const flashbacks = {};
  for (const clave of ["strength", "weakness"]) {
    for (let n = 1; n <= 5; n++) flashbacks[`${clave}${n}`] = { description: "", state: n % 3 };
  }
  const sistemas = {
    character: {
      flashbacks, notes: "", wounds: {}, deathAliens: { current: 47, total: 316 }, history: {},
      rank: objeto("rank", { quote: "Cita", responsibility: "Orden" }),
      weapons: [objeto("weapon", { cc: "1", cd: "1d10", ld: "-", cdcurrent: "2d6" })],
      equipment: [objeto("equipment", { uses: 3, used: 1 })],
      resources: [objeto("resource", { uses: 1 })],
      medals: [objeto("medal", { bars: 2 })]
    },
    alien: { hazardSheets: { total: 1, battle: { value: 0, max: 1 } }, alienHabilities: [objeto("alienHability")] }
  };
  return new Documento({ id: "doc", name: "Nombre", img: "x.png", uuid: "X.doc", system: sistemas[tipo] ?? { bars: 1, uses: 2 } });
}

test("el manifiesto declara v14 y atributos que existen", async () => {
  const manifiesto = JSON.parse(await leer("system.json"));
  assert.deepEqual(manifiesto.compatibility, { minimum: "14", verified: "14", maximum: "14" });
  assert.equal(manifiesto.primaryTokenAttribute, "hp");
  assert.deepEqual(manifiesto.grid, { distance: 5, units: "m" });
  assert.equal(CONFIG.Combat.documentClass, MasacreCombat);
});

test("las ocho hojas son ApplicationV2 y sus plantillas existen", async () => {
  assert.equal(registros.length, 8);
  for (const [, ambito, Ficha, opciones] of registros) {
    assert.equal(ambito, "masacre");
    assert.ok(Ficha.prototype instanceof Aplicacion);
    assert.equal(opciones.makeDefault, true);
    const comun = Object.getPrototypeOf(Ficha).DEFAULT_OPTIONS;
    assert.ok(comun.classes.includes("masacre"));
    assert.equal(comun.form.submitOnChange, true);
    for (const { template } of Object.values(Ficha.PARTS)) await leer(template);
  }
});

test("se precargan todos los parciales", async () => {
  const archivos = await readdir(new URL("templates/partials/", raiz));
  assert.deepEqual(precargadas.map(ruta => ruta.split("/").pop()).sort(), archivos.sort());
});

test("cada hoja se pinta en los dos idiomas y sus acciones existen", async () => {
  for (idioma of ["es", "en"]) {
    for (const [, , Ficha, { types: [tipo] }] of registros) {
      const contexto = await new Ficha(documentoDe(tipo))._prepareContext({});
      const acciones = { editImage: true, ...Object.getPrototypeOf(Ficha).DEFAULT_OPTIONS.actions, ...Ficha.DEFAULT_OPTIONS.actions };
      for (const { template } of Object.values(Ficha.PARTS)) {
        const html = Handlebars.compile(await leer(template))(contexto);
        assert.ok(!html.includes("<form"), `${tipo}: ApplicationV2 ya crea el formulario`);
        assert.ok(!html.includes("undefined"), `${tipo}: falta un dato`);
        for (const boton of html.match(/<button[^>]*>/g) ?? []) assert.match(boton, /type="button"/);
        for (const [, accion] of html.matchAll(/data-action="(\w+)"/g)) assert.ok(acciones[accion], `${tipo}: ${accion}`);
      }
      await readFile(new URL(`assets/img/cabeceras/cab-${contexto.ilustracion}.png`, raiz));
    }
  }
  idioma = "es";
});

test("los idiomas tienen las mismas claves", () => {
  const claves = (nivel, ruta = "") => Object.entries(nivel).flatMap(([clave, valor]) =>
    typeof valor === "object" ? claves(valor, `${ruta}${clave}.`) : `${ruta}${clave}`);
  assert.deepEqual(claves(idiomas.es).sort(), claves(idiomas.en).sort());
});

test("las tiradas adjuntan los dados y conservan la fórmula", async () => {
  const actor = { id: "actor", uuid: "Actor.actor", name: "Marine", img: "x.png", system: {}, token: { id: "token" } };
  const inicio = mensajes.length;
  dado = 4;
  assert.equal(await realizarTiradas.actor.hability(actor, { type: "hability", value: "6", description: "HC" }), 4);
  dado = 9;
  await realizarTiradas.actor.hability(actor, { type: "hability", value: "6", description: "HC" });
  await realizarTiradas.item.bajas(actor, { type: "bajas", value: "2d6", weapon: "Rifle", stat: "CD" });
  const [exito, fallo, bajas] = mensajes.slice(inicio);
  assert.match(exito.content, /¡Toma ya!/);
  assert.match(fallo.content, /La has cagado/);
  assert.match(bajas.content, /2d6/);
  assert.deepEqual(bajas.flags.masacre.bajas, { actorUuid: "Actor.actor", cantidad: 9, aplicadas: false });
  for (const mensaje of [exito, fallo, bajas]) {
    assert.ok(mensaje.rolls[0] instanceof Roll);
    assert.deepEqual(mensaje.speaker, { actor: "actor", token: "token" });
  }
});

test("una distancia sin valor no se tira", async () => {
  const inicio = mensajes.length;
  for (const value of ["-", "0", "", undefined]) await realizarTiradas.item.bajas({ system: {} }, { type: "bajas", value });
  assert.equal(mensajes.length, inicio);
});

test("la información de cada objeto llega al chat", async () => {
  const items = ["weapon", "equipment", "resource", "medal", "alienHability"].map(tipo => objeto(tipo, { bars: 1 }));
  for (const item of items) item.toObject = () => ({ name: item.name, img: item.img, system: { ...item.system } });
  const Ficha = registros[0][2];
  const ficha = new Ficha({ id: "actor", items: new Map(items.map(item => [item.id, item])) });
  const inicio = mensajes.length;
  for (const item of items) await ficha._alInfoObjeto(null, { closest: () => ({ dataset: { itemId: item.id } }) });
  assert.equal(mensajes.length - inicio, items.length);
});

test("el arma muestra y tira su valor mejorado", async () => {
  const arma = objeto("weapon", { cc: "1", cd: "1d10", ld: "3d10" }, { isEmbedded: true });
  await arma._preCreate();
  assert.deepEqual(arma.origen, { "system.cccurrent": "1", "system.cdcurrent": "1d10", "system.ldcurrent": "3d10" });
  arma.prepareDerivedData();
  assert.deepEqual([arma.system.ccmax, arma.system.cdmax, arma.system.ldmax], ["1d10", "2d10", "1d100"]);
  for (const esperado of ["2d6", "2d10", "2d10"]) {
    await arma.mejorar("cd");
    assert.equal(arma.valorActual("cd"), esperado);
  }
});

test("los usos se marcan y se liberan", async () => {
  const equipo = objeto("equipment", { uses: 3, used: 0 });
  await equipo.alternarUso(1);
  assert.equal(equipo.system.used, 2);
  await equipo.alternarUso(1);
  assert.equal(equipo.system.used, 1);
});

test("un rango sustituye al anterior y trae su equipo sin duplicarlo", async () => {
  let borrados;
  let creados;
  const actor = new MasacreActor({
    items: [{ id: "viejo", type: "rank" }, { id: "nuevo", type: "rank" }, { id: "e", type: "equipment", name: "Medipack" }],
    deleteEmbeddedDocuments: async (_, ids) => { borrados = ids; },
    createEmbeddedDocuments: async (_, datos) => { creados = datos; },
    update: async () => {}
  });
  game.items = [{ type: "equipment", name: "Bengalas", toObject: () => ({ name: "Bengalas" }) }];
  await actor.aplicarRango({ id: "nuevo", img: "x", system: { equipment: "medipack # bengalas # BENGALAS", resources: "" } });
  assert.deepEqual(borrados, ["viejo"]);
  assert.deepEqual(creados, [{ name: "Bengalas" }]);
});

test("las bajas de una tirada se suman una sola vez", async () => {
  const actor = new Documento({ isOwner: true, system: { deathAliens: { current: 5, total: 20 } } });
  actores["Actor.a"] = actor;
  let marca = { actorUuid: "Actor.a", cantidad: 8, aplicadas: false };
  const mensaje = { getFlag: () => marca, setFlag: async (_, __, valor) => { marca = valor; } };
  const boton = { dataset: {}, disabled: false };
  const inicio = avisos.length;
  await Promise.all([aplicarBajas(mensaje, boton), aplicarBajas(mensaje, boton)]);
  await aplicarBajas(mensaje, { dataset: {}, disabled: false });
  assert.deepEqual(actor.system.deathAliens, { current: 13, total: 28 });
  assert.equal(avisos.length - inicio, 1);
});

test("la iniciativa sigue el manual y se vacía en cada ronda", async () => {
  dado = 4;
  const actor = (type, system) => ({ id: type, uuid: type, name: type, type, system });
  const combate = new MasacreCombat({
    combatants: new Map([
      ["a", { isOwner: true, actor: actor("alien", { alienSkill: 3 }) }],
      ["b", { isOwner: true, actor: actor("character", { combatSkill: 6 }) }],
      ["c", { isOwner: true, actor: null }]
    ])
  });
  await combate.rollInitiative(["a", "b", "c"]);
  assert.deepEqual(combate.iniciativas, [["a", -6], ["b", 4]]);
  await combate._onStartRound({ round: 1 });
  assert.equal(combate.reinicios, 0);
  await combate._onStartRound({ round: 2 });
  assert.equal(combate.reinicios, 1);
});

test("tirar desde la hoja en combate actualiza la iniciativa", async () => {
  dado = 4;
  const actor = { id: "marine", uuid: "x", name: "Marine", system: {} };
  const iniciativas = [];
  game.combat = {
    combatants: [{ actor: null }, { id: "combatiente", actor }],
    setInitiative: async (...args) => iniciativas.push(args)
  };
  try {
    await realizarTiradas.general.nuevaTirada(actor, { type: "hability", value: "3", description: "HC" });
    assert.deepEqual(iniciativas, [["combatiente", -6]]);
  } finally {
    game.combat = null;
  }
});

test("el nombre de la cabecera se ajusta cuando la ventana tiene su ancho y no antes", async () => {
  const vigias = [];
  const previos = [globalThis.ResizeObserver, globalThis.document, globalThis.getComputedStyle];
  globalThis.ResizeObserver = class {
    constructor(aviso) { this.aviso = aviso; vigias.push(this); }
    observe() { this.activo = true; }
    disconnect() { this.activo = false; }
  };
  globalThis.document = { fonts: { load: async () => [] } };
  globalThis.getComputedStyle = elemento => ({ font: "", fontSize: elemento.style.fontSize || "56px" });
  try {
    const { AlienSheet } = await import("../modules/sheets/AlienSheet.mjs");
    const nombre = {
      style: { fontSize: "" },
      clientWidth: 0,
      closest: () => ({}),
      get scrollWidth() { return 10 * Number.parseFloat(this.style.fontSize || "56"); }
    };
    const hoja = new AlienSheet({});
    hoja.element = { querySelector: () => nombre };
    await hoja._onRender({}, {});
    assert.equal(nombre.style.fontSize, "");
    nombre.clientWidth = 600;
    vigias[0].aviso();
    assert.equal(nombre.style.fontSize, "");
    nombre.clientWidth = 400;
    vigias[0].aviso();
    assert.equal(nombre.style.fontSize, "40px");
    nombre.clientWidth = 600;
    vigias[0].aviso();
    assert.equal(nombre.style.fontSize, "");
    await hoja._onRender({}, {});
    assert.deepEqual(vigias.map(vigia => vigia.activo), [false, true]);
    hoja._onClose({});
    assert.equal(vigias[1].activo, false);
  } finally {
    [globalThis.ResizeObserver, globalThis.document, globalThis.getComputedStyle] = previos;
  }
});
