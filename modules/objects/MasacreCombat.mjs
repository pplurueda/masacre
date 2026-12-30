import { realizarTiradas } from "../realizarTiradas.js";

export class MasacreCombat extends foundry.documents.Combat {

    // El manual no usa una fórmula: el d10 de la acción decide el orden.
    // Desde el rastreador se tira la habilidad de combate de cada participante.
    async rollInitiative(ids, options = {}) {
        for (const id of [ids].flat()) {
            const combatiente = this.combatants.get(id);
            const actor = combatiente?.actor;
            if (!actor || !combatiente.isOwner) continue;
            const alien = actor.type === "alien";
            const resultado = await realizarTiradas.actor.hability(actor, {
                type: "hability",
                stat: alien ? "alienSkill" : "combatSkill",
                description: game.i18n.localize(alien ? "masacre.alien.alienSkillAcronym" : "masacre.character.combatSkillAcronym"),
                value: alien ? actor.system.alienSkill : actor.system.combatSkill
            });
            const valor = alien ? actor.system.alienSkill : actor.system.combatSkill;
            await this.setInitiative(id, realizarTiradas.actor.valorIniciativa(resultado, valor));
        }
        return this;
    }

    // Foundry lo ejecuta en un único cliente de director, después de cambiar de ronda.
    async _onStartRound(context) {
        await super._onStartRound(context);
        if (context.round > 1) await this.resetAll();
    }
}
