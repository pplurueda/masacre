export function aviso(tipo, clave, datos = {}, sello = "!", tono = tipo) {
    const escapar = valor => foundry.utils.escapeHTML(String(valor));
    const seguros = Object.fromEntries(Object.entries(datos).map(([k, v]) => [k, escapar(v)]));
    const texto = game.i18n.format(clave, seguros);
    const html = `<span class="masacre-aviso masacre-aviso--${tono}"><b>${escapar(sello)}</b><span>${texto}</span></span>`;
    return ui.notifications[tipo](html, { console: false });
}

export async function confirmarBorrado(item) {
    const escapar = valor => foundry.utils.escapeHTML(String(valor));
    const tipo = game.i18n.localize(`TYPES.Item.${item.type}`);
    const contenido = game.i18n.format("masacre.dialog.deleteText", {
        item: escapar(item.name),
        actor: escapar(item.actor?.name ?? "")
    });
    return foundry.applications.api.DialogV2.confirm({
        classes: ["masacre", "masacre-dialogo"],
        window: { title: game.i18n.format("masacre.dialog.deleteTitle", { type: tipo }) },
        content: `<p>${contenido}</p>`,
        yes: { label: game.i18n.localize("masacre.general.delete"), class: "masacre-peligro" },
        no: { label: game.i18n.localize("masacre.general.cancel"), default: true },
        rejectClose: false,
        modal: true
    });
}
