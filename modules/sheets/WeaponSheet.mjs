import { MasacreSheetMixin } from "./MasacreSheetMixin.mjs";
import { WEAPON_STAT_VALUES } from "../documents/dataModels/WeaponDataModel.mjs";

const RUTA = "systems/masacre/templates";

export class WeaponSheet extends MasacreSheetMixin(foundry.applications.sheets.ItemSheetV2) {

    static DEFAULT_OPTIONS = {
        classes: ["weaponSheet"],
        position: { width: 750, height: 750 },
        actions: { cambiarValor: this.prototype._alCambiarValor }
    };

    static PARTS = {
        cabecera: { template: `${RUTA}/partials/sheet-header.hbs` },
        cuerpo: { template: `${RUTA}/sheets/items/weaponSheet.hbs`, scrollable: [""] }
    };

    async _prepareContext(options) {
        const context = await super._prepareContext(options);
        const { system } = this.document;
        return Object.assign(context, {
            ilustracion: "arma",
            distancias: ["cc", "cd", "ld"].map(stat => ({
                stat,
                etiqueta: `masacre.weapon.${stat}`,
                nombre: `masacre.weapon.${stat}Full`,
                valor: system[stat] || "-",
                maximo: system[`${stat}max`]
            })),
            descripcion: await this._enriquecer(system.description)
        });
    }

    async _alCambiarValor(event, target) {
        const { stat, direction } = target.dataset;
        const total = WEAPON_STAT_VALUES.length;
        const indice = Math.max(0, WEAPON_STAT_VALUES.indexOf(this.document.system[stat] || "-"));
        const nuevo = (indice + (direction === "up" ? 1 : total - 1)) % total;
        await this.document.update({ [`system.${stat}`]: WEAPON_STAT_VALUES[nuevo] });
    }
}
