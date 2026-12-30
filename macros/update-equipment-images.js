// Cambia la imagen de todos los objetos de equipo del mundo por la del sistema.

(async () => {
    const { aviso } = await import(foundry.utils.getRoute("systems/masacre/modules/avisos.mjs"));
    const equipo = game.items.filter(item => item.type === "equipment");
    if (!equipo.length) return aviso("warn", "masacre.notice.noEquipment");

    const img = "systems/masacre/assets/img/Equipment.png";
    await Item.updateDocuments(equipo.map(item => ({ _id: item.id, img })));
    aviso("info", "masacre.notice.equipmentUpdated", {}, equipo.length);
})();
