import { MasacreSheetMixin } from "./MasacreSheetMixin.mjs";

const RUTA = "systems/masacre/templates";

export class RankSheet extends MasacreSheetMixin(foundry.applications.sheets.ItemSheetV2) {

    static DEFAULT_OPTIONS = {
        classes: ["rankSheet"],
        position: { width: 550, height: 850 }
    };

    static PARTS = {
        cabecera: { template: `${RUTA}/partials/sheet-header.hbs` },
        cuerpo: { template: `${RUTA}/sheets/items/rankSheet.hbs`, scrollable: [""] }
    };

    async _prepareContext(options) {
        const context = await super._prepareContext(options);
        const { system } = this.document;
        return Object.assign(context, {
            ilustracion: "rango",
            descripcion: await this._enriquecer(system.description),
            cita: await this._enriquecer(system.quote),
            responsabilidad: await this._enriquecer(system.responsibility)
        });
    }
}
