import { MasacreSheetMixin } from "./MasacreSheetMixin.mjs";

const RUTA = "systems/masacre/templates";

export class MedalSheet extends MasacreSheetMixin(foundry.applications.sheets.ItemSheetV2) {

    static DEFAULT_OPTIONS = {
        classes: ["medalSheet"],
        position: { width: 700, height: 650 },
        actions: { cambiarBarras: this.prototype._alCambiarBarras }
    };

    static PARTS = {
        cabecera: { template: `${RUTA}/partials/sheet-header.hbs` },
        cuerpo: { template: `${RUTA}/sheets/items/medalSheet.hbs`, scrollable: [""] }
    };

    async _prepareContext(options) {
        const context = await super._prepareContext(options);
        const { system } = this.document;
        return Object.assign(context, {
            ilustracion: "medalla",
            descripcion: await this._enriquecer(system.description)
        });
    }

    async _alCambiarBarras(event, target) {
        const cambio = target.dataset.direction === "up" ? 1 : -1;
        await this.document.update({ "system.bars": Math.max(0, (this.document.system.bars ?? 0) + cambio) });
    }
}
