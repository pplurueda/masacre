import { realizarTiradas } from "../realizarTiradas.js";
import { confirmarBorrado } from "../avisos.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;

const PLANTILLAS_INFO = {
    weapon: "weaponInfo", equipment: "equipmentInfo", resource: "resourceInfo",
    medal: "medalInfo", alienHability: "alienHabilityInfo"
};

export const MasacreSheetMixin = Base => class extends HandlebarsApplicationMixin(Base) {

    static DEFAULT_OPTIONS = {
        classes: ["masacre"],
        window: { resizable: true },
        form: { submitOnChange: true, closeOnSubmit: false },
        actions: {
            tirar: this.prototype._alTirar,
            infoObjeto: this.prototype._alInfoObjeto,
            editarObjeto: this.prototype._alEditarObjeto,
            borrarObjeto: this.prototype._alBorrarObjeto,
            desplegar: this.prototype._alDesplegar
        }
    };

    // Descripciones abiertas: sobreviven a cada redibujado.
    _desplegados = new Set();

    async _prepareContext(options) {
        const context = await super._prepareContext(options);
        return Object.assign(context, {
            system: this.document.system,
            config: CONFIG.masacre,
            isGM: game.user.isGM
        });
    }

    async _enriquecer(html, secrets = this.document.isOwner) {
        return foundry.applications.ux.TextEditor.implementation.enrichHTML(html ?? "", {
            relativeTo: this.document,
            secrets
        });
    }

    async _onRender(context, options) {
        await super._onRender(context, options);
        this._vigilarNombre();
    }

    _onClose(options) {
        super._onClose(options);
        this._vigia?.disconnect();
    }

    // En la primera apertura la ventana aún no tiene su ancho definitivo ni, a veces, la fuente cargada.
    // Se mide al fijarse el ancho, cada vez que cambia y cuando llega la fuente.
    _vigilarNombre() {
        this._vigia?.disconnect();
        const nombre = this.element.querySelector(".header-name");
        if (!nombre) return;
        this._vigia = new ResizeObserver(() => this._ajustarNombre());
        this._vigia.observe(nombre.closest(".sheet-header"));
        document.fonts.load(getComputedStyle(nombre).font).then(() => this._ajustarNombre(), () => {});
    }

    // Foundry desactiva los botones para observadores; leer descripciones sigue permitido.
    _toggleDisabled(disabled) {
        super._toggleDisabled(disabled);
        const lectura = '[data-action="desplegar"], [data-action="infoObjeto"]';
        for (const boton of this.element.querySelectorAll(lectura)) boton.disabled = false;
    }

    _ajustarNombre() {
        const nombre = this.element?.querySelector(".header-name");
        if (!nombre?.clientWidth) return;
        nombre.style.fontSize = "";
        let tam = Number.parseFloat(getComputedStyle(nombre).fontSize);
        while (tam > 24 && nombre.scrollWidth > nombre.clientWidth) nombre.style.fontSize = `${tam -= 2}px`;
    }

    // Datos comunes de un objeto dentro de una lista de la hoja.
    async _filas(items, extra = () => ({})) {
        return Promise.all(items.map(async item => ({
            id: item.id,
            name: item.name,
            img: item.img,
            system: item.system,
            abierto: this._desplegados.has(item.id),
            descripcion: await this._enriquecer(item.system.description),
            ...extra(item)
        })));
    }

    _objeto(target) {
        const id = target.closest("[data-item-id]")?.dataset.itemId;
        return this.document.items?.get(id) ?? null;
    }

    async _alTirar(event, target) {
        await realizarTiradas.general.nuevaTirada(this.document, target.dataset);
    }

    async _alInfoObjeto(event, target) {
        const item = this._objeto(target);
        const plantilla = PLANTILLAS_INFO[item?.type];
        if (!plantilla) return;
        const datos = item.toObject();
        datos.system.description = await this._enriquecer(datos.system.description, false);
        const content = await foundry.applications.handlebars.renderTemplate(
            `systems/masacre/templates/messages/${plantilla}.hbs`, { item: datos });
        await foundry.documents.ChatMessage.create({
            style: CONST.CHAT_MESSAGE_STYLES.OTHER,
            speaker: foundry.documents.ChatMessage.getSpeaker({ actor: this.document }),
            content
        });
    }

    _alEditarObjeto(event, target) {
        this._objeto(target)?.sheet.render({ force: true });
    }

    async _alBorrarObjeto(event, target) {
        const item = this._objeto(target);
        if (item && await confirmarBorrado(item)) await item.delete();
    }

    _alDesplegar(event, target) {
        const fila = target.closest("[data-item-id]");
        const abierto = !this._desplegados.has(fila.dataset.itemId);
        this._desplegados[abierto ? "add" : "delete"](fila.dataset.itemId);
        fila.classList.toggle("abierto", abierto);
        target.setAttribute("aria-expanded", String(abierto));
    }
};
