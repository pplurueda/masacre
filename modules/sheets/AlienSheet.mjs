import { MasacreSheetMixin } from "./MasacreSheetMixin.mjs";

const RUTA = "systems/masacre/templates";

export class AlienSheet extends MasacreSheetMixin(foundry.applications.sheets.ActorSheetV2) {

    static DEFAULT_OPTIONS = {
        classes: ["alienSheet"],
        position: { width: 950, height: 650 }
    };

    static PARTS = {
        cabecera: { template: `${RUTA}/partials/sheet-header.hbs` },
        cuerpo: { template: `${RUTA}/sheets/actors/alienSheet.hbs`, scrollable: [""] }
    };

    async _prepareContext(options) {
        const context = await super._prepareContext(options);
        const { system } = this.document;
        return Object.assign(context, {
            ilustracion: "alien",
            habilidades: await this._filas(system.alienHabilities),
            descripcion: await this._enriquecer(system.description)
        });
    }
}
