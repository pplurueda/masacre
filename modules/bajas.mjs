import { aviso } from "./avisos.mjs";

const animados = new Set();

// Los mensajes antiguos no tienen flag: se leen los data-* que ya guardaban.
function leerBajas(message, boton) {
    const guardado = message.getFlag("masacre", "bajas") ?? {};
    return {
        actorUuid: guardado.actorUuid ?? (boton.dataset.actorId ? `Actor.${boton.dataset.actorId}` : null),
        cantidad: guardado.cantidad ?? (Number.parseInt(boton.dataset.casualties) || 0),
        aplicadas: guardado.aplicadas ?? false
    };
}

export async function alPintarMensaje(message, html) {
    const tarjeta = html.querySelector(".masacre-tarjeta");
    if (tarjeta && !animados.has(message.id) && Date.now() - message.timestamp < 5000) {
        animados.add(message.id);
        tarjeta.classList.add("es-nueva");
    }

    const boton = html.querySelector(".add-casualties-btn");
    if (!boton) return;
    const bajas = leerBajas(message, boton);
    const permitido = message.canUserModify(game.user, "update");
    boton.disabled = bajas.aplicadas || !permitido;
    boton.classList.toggle("agotado", boton.disabled);
    if (bajas.aplicadas) boton.textContent = game.i18n.localize("masacre.roll.casualtiesAdded");
    boton.addEventListener("click", evento => {
        evento.preventDefault();
        return aplicarBajas(message, boton);
    });
}

export async function aplicarBajas(message, boton) {
    const bajas = leerBajas(message, boton);
    if (boton.disabled || bajas.aplicadas) return;
    boton.disabled = true;

    const actor = bajas.actorUuid ? await foundry.utils.fromUuid(bajas.actorUuid) : null;
    if (!actor?.isOwner) {
        boton.disabled = false;
        return aviso("error", actor ? "masacre.notice.noPermission" : "masacre.notice.actorNotFound");
    }

    const mision = actor.system.deathAliens.current + bajas.cantidad;
    await message.setFlag("masacre", "bajas", { ...bajas, aplicadas: true });
    try {
        await actor.update({
            "system.deathAliens.current": mision,
            "system.deathAliens.total": actor.system.deathAliens.total + bajas.cantidad
        });
    } catch (error) {
        await message.setFlag("masacre", "bajas", { ...bajas, aplicadas: false });
        throw error;
    }
    aviso("info", "masacre.notice.casualtiesAdded", { mission: mision }, `+${bajas.cantidad}`, "bajas");
}
