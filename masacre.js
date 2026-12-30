import {masacre} from './modules/config.js';

import {CharacterDataModel} from './modules/documents/dataModels/CharacterDataModel.mjs';
import {AlienDataModel} from './modules/documents/dataModels/AlienDataModel.mjs';
import {RankDataModel} from './modules/documents/dataModels/RankDataModel.mjs';
import {WeaponDataModel} from './modules/documents/dataModels/WeaponDataModel.mjs';
import {AlienHabilityDataModel} from './modules/documents/dataModels/AlienHabilityDataModel.mjs';
import {EquipmentDataModel} from './modules/documents/dataModels/EquipmentDataModel.mjs';
import {ResourceDataModel} from './modules/documents/dataModels/ResourceDataModel.mjs';
import {MedalDataModel} from './modules/documents/dataModels/MedalDataModel.mjs';

import {MasacreActor} from './modules/objects/MasacreActor.mjs';
import {MasacreItem} from './modules/objects/MasacreItem.mjs';
import {MasacreCombat} from './modules/objects/MasacreCombat.mjs';

import {alPintarMensaje} from './modules/bajas.mjs';

import {CharacterSheet} from './modules/sheets/CharacterSheet.mjs';
import {AlienSheet} from './modules/sheets/AlienSheet.mjs';

import {WeaponSheet} from './modules/sheets/WeaponSheet.mjs';
import {RankSheet} from './modules/sheets/RankSheet.mjs';
import {AlienHabilitySheet} from './modules/sheets/AlienHabilitySheet.mjs';
import {EquipmentSheet} from './modules/sheets/EquipmentSheet.mjs';
import {ResourceSheet} from './modules/sheets/ResourceSheet.mjs';
import {MedalSheet} from './modules/sheets/MedalSheet.mjs';

async function preloadHandlebarsTemplates() {
    const paths = [
        "systems/masacre/templates/partials/sheet-header.hbs",
        "systems/masacre/templates/partials/item-controls.hbs",
        "systems/masacre/templates/partials/rich-text.hbs",
        "systems/masacre/templates/partials/flashback-list.hbs",
        "systems/masacre/templates/partials/character-info.hbs",
        "systems/masacre/templates/partials/character-creatures-killed.hbs",
        "systems/masacre/templates/partials/character-health.hbs",
        "systems/masacre/templates/partials/character-once-per-planet.hbs",
        "systems/masacre/templates/partials/character-weapons.hbs",
        "systems/masacre/templates/partials/character-stats.hbs",
        "systems/masacre/templates/partials/character-rank-details.hbs",
        "systems/masacre/templates/partials/character-equipment.hbs",
        "systems/masacre/templates/partials/character-medals.hbs",
        "systems/masacre/templates/partials/character-resources.hbs",
        "systems/masacre/templates/partials/character-history.hbs",
        "systems/masacre/templates/partials/alien-stats-section.hbs",
        "systems/masacre/templates/partials/alien-hazard-sheets-section.hbs",
        "systems/masacre/templates/partials/alien-description-section.hbs",
        "systems/masacre/templates/partials/alien-abilities-section.hbs"
    ];

    return foundry.applications.handlebars.loadTemplates(paths);
}

Hooks.once("init", function(){

    CONFIG.masacre = masacre;
    CONFIG.debug.hooks = false;

    CONFIG.Actor.documentClass = MasacreActor;
    CONFIG.Actor.dataModels = {
        character: CharacterDataModel,
        alien: AlienDataModel        
    };

    CONFIG.Combat.documentClass = MasacreCombat;

    CONFIG.Item.documentClass = MasacreItem;
    CONFIG.Item.dataModels = {
        rank: RankDataModel,
        weapon: WeaponDataModel,
        alienHability: AlienHabilityDataModel,
        equipment: EquipmentDataModel,
        resource: ResourceDataModel,
        medal: MedalDataModel
    };

    const { DocumentSheetConfig } = foundry.applications.apps;
    const { ActorSheetV2, ItemSheetV2 } = foundry.applications.sheets;
    const { Actor, Item } = foundry.documents;

    DocumentSheetConfig.unregisterSheet(Actor, "core", ActorSheetV2);
    DocumentSheetConfig.registerSheet(Actor, "masacre", CharacterSheet, {makeDefault: true, types: ["character"], themes: null});
    DocumentSheetConfig.registerSheet(Actor, "masacre", AlienSheet, {makeDefault: true, types: ["alien"], themes: null});

    DocumentSheetConfig.unregisterSheet(Item, "core", ItemSheetV2);
    DocumentSheetConfig.registerSheet(Item, "masacre", RankSheet, {makeDefault: true, types: ["rank"], themes: null});
    DocumentSheetConfig.registerSheet(Item, "masacre", WeaponSheet, {makeDefault: true, types: ["weapon"], themes: null});
    DocumentSheetConfig.registerSheet(Item, "masacre", AlienHabilitySheet, {makeDefault: true, types: ["alienHability"], themes: null});
    DocumentSheetConfig.registerSheet(Item, "masacre", EquipmentSheet, {makeDefault: true, types: ["equipment"], themes: null});
    DocumentSheetConfig.registerSheet(Item, "masacre", ResourceSheet, {makeDefault: true, types: ["resource"], themes: null});
    DocumentSheetConfig.registerSheet(Item, "masacre", MedalSheet, {makeDefault: true, types: ["medal"], themes: null});

    preloadHandlebarsTemplates();

    Handlebars.registerHelper('toUpperCase', function (str) {
        
        return str.toUpperCase();
    });

    Handlebars.registerHelper('times', function(n, options) {
        let result = '';
        for (let i = 0; i < n; i++) {
            result += options.fn({ index: i });
        }
        return result;
    });
});

Hooks.on("renderChatMessageHTML", alPintarMensaje);
