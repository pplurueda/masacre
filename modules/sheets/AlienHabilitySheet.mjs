import { MasacreSheetMixin } from "./MasacreSheetMixin.mjs";

const RUTA = "systems/masacre/templates";

export class AlienHabilitySheet extends MasacreSheetMixin(foundry.applications.sheets.ItemSheetV2) {

    static DEFAULT_OPTIONS = {
        classes: ["alienHabilitySheet"],
        position: { width: 850, height: 500 }
    };

    static PARTS = {
        cabecera: { template: `${RUTA}/partials/sheet-header.hbs` },
        cuerpo: { template: `${RUTA}/sheets/items/alienHabilitySheet.hbs`, scrollable: [""] }
    };

    async _prepareContext(options) {
        const context = await super._prepareContext(options);
        const { system } = this.document;
        return Object.assign(context, {
            ilustracion: "habilidad",
            descripcion: await this._enriquecer(system.description)
        });
    }
}
