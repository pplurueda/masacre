import { MasacreSheetMixin } from "./MasacreSheetMixin.mjs";

const RUTA = "systems/masacre/templates";

export class CharacterSheet extends MasacreSheetMixin(foundry.applications.sheets.ActorSheetV2) {

    static DEFAULT_OPTIONS = {
        classes: ["characterSheet"],
        position: { width: 1200, height: 760 },
        actions: {
            mejorarArma: this.prototype._alMejorarArma,
            alternarUso: this.prototype._alAlternarUso,
            cambiarFlashback: this.prototype._alCambiarFlashback
        }
    };

    static PARTS = {
        cabecera: { template: `${RUTA}/partials/sheet-header.hbs` },
        cuerpo: { template: `${RUTA}/sheets/actors/characterSheet.hbs`, scrollable: [""] }
    };

    async _prepareContext(options) {
        const context = await super._prepareContext(options);
        const { system } = this.document;
        const usos = item => ({
            usos: Array.from({ length: item.system.uses ?? 0 }, (_, index) => ({ index, usado: index < (item.system.used ?? 0) }))
        });
        const tiros = item => ({
            tiros: [["cc", "masacre.weapon.cc"], ["cd", "masacre.weapon.cd"], ["ld", "masacre.weapon.ld"]].map(([stat, etiqueta]) => {
                const valor = item.valorActual(stat);
                return {
                    stat,
                    etiqueta,
                    valor,
                    tirable: !["-", "0"].includes(valor),
                    mejorable: valor !== "-" && valor !== item.system[`${stat}max`]
                };
            })
        });
        const recuerdos = tipo => [1, 2, 3, 4, 5].map(n => {
            const { description, state } = system.flashbacks[`${tipo}${n}`];
            return {
                numero: n,
                ruta: `system.flashbacks.${tipo}${n}`,
                description,
                state,
                bloqueado: state !== 1,
                estado: `masacre.character.${["flashbackDisabled", "flashbackEnabled", "flashbackUsed"][state]}`,
                // El quinto defecto es siempre el mismo.
                fijo: tipo === "weakness" && n === 5
            };
        });
        return Object.assign(context, {
            ilustracion: "personaje",
            rango: system.rank,
            cualidades: recuerdos("strength"),
            defectos: recuerdos("weakness"),
            armas: await this._filas(system.weapons, tiros),
            equipo: await this._filas(system.equipment, usos),
            recursos: await this._filas(system.resources, usos),
            medallas: await this._filas(system.medals),
            rangoTexto: {
                description: await this._enriquecer(system.rank?.system.description),
                quote: await this._enriquecer(system.rank?.system.quote),
                responsibility: await this._enriquecer(system.rank?.system.responsibility)
            },
            notas: await this._enriquecer(system.notes)
        });
    }

    async _alMejorarArma(event, target) {
        if (game.user.isGM) await this._objeto(target)?.mejorar(target.dataset.stat);
    }

    async _alAlternarUso(event, target) {
        await this._objeto(target)?.alternarUso(Number(target.dataset.index));
    }

    async _alCambiarFlashback(event, target) {
        const { field, state } = target.dataset;
        await this.document.update({ [field]: ((Number.parseInt(state) || 0) + 1) % 3 });
    }
}
