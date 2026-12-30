import { MasacreSheetMixin } from "./MasacreSheetMixin.mjs";

const RUTA = "systems/masacre/templates";

export class EquipmentSheet extends MasacreSheetMixin(foundry.applications.sheets.ItemSheetV2) {

    static DEFAULT_OPTIONS = {
        classes: ["equipmentSheet"],
        position: { width: 850, height: 500 }
    };

    static PARTS = {
        cabecera: { template: `${RUTA}/partials/sheet-header.hbs` },
        cuerpo: { template: `${RUTA}/sheets/items/equipmentSheet.hbs`, scrollable: [""] }
    };

    async _prepareContext(options) {
        const context = await super._prepareContext(options);
        const { system } = this.document;
        return Object.assign(context, {
            ilustracion: "equipo",
            descripcion: await this._enriquecer(system.description)
        });
    }
}
