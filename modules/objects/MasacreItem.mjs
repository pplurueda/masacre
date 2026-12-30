import { WEAPON_STAT_VALUES } from "../documents/dataModels/WeaponDataModel.mjs";

const DISTANCIAS = ["cc", "cd", "ld"];

export class MasacreItem extends foundry.documents.Item {

    prepareDerivedData() {
        super.prepareDerivedData();
        if (this.type !== "weapon") return;
        for (const stat of DISTANCIAS) {
            const inicial = Math.max(0, WEAPON_STAT_VALUES.indexOf(this.system[stat] || "-"));
            const maximo = Math.min(inicial + 2, WEAPON_STAT_VALUES.length - 1);
            this.system[`${stat}max`] = WEAPON_STAT_VALUES[maximo];
        }
    }

    // Valor que se muestra y se tira. Un valor actual vacío equivale al inicial.
    valorActual(stat) {
        return this.system[`${stat}current`] || this.system[stat] || "-";
    }

    // Solo se ejecuta en el cliente que crea el objeto.
    async _preCreate(data, options, user) {
        if ((await super._preCreate(data, options, user)) === false) return false;
        if (!this.isEmbedded || this.type !== "weapon") return;
        const cambios = {};
        for (const stat of DISTANCIAS) {
            if (!this.system[`${stat}current`]) cambios[`system.${stat}current`] = this.system[stat] || "-";
        }
        this.updateSource(cambios);
    }

    // Se ejecuta en todos los clientes: solo actúa el que creó el objeto.
    _onCreate(data, options, userId) {
        super._onCreate(data, options, userId);
        if (game.user.id !== userId) return;
        if (this.type === "rank" && this.actor?.type === "character") this.actor.aplicarRango(this);
    }

    async mejorar(stat) {
        if (this.type !== "weapon") return;
        const actual = this.valorActual(stat);
        if (actual === "-") return;
        const indice = WEAPON_STAT_VALUES.indexOf(actual);
        const maximo = WEAPON_STAT_VALUES.indexOf(this.system[`${stat}max`]);
        if (indice === -1 || indice >= maximo) return;
        return this.update({ [`system.${stat}current`]: WEAPON_STAT_VALUES[indice + 1] });
    }

    // Pulsar la casilla n marca hasta n; pulsar la última marcada la libera.
    async alternarUso(indice) {
        const usados = this.system.used ?? 0;
        const nuevo = indice < usados ? indice : indice + 1;
        return this.update({ "system.used": Math.clamp(nuevo, 0, this.system.uses ?? 0) });
    }
}
