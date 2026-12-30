export class MasacreActor extends foundry.documents.Actor {
    //async applyDamage(damage) { // Omitted for brevity. }
  
    prepareDerivedData() {
      super.prepareDerivedData();

      this._prepareCharacterDerivedData();
    }

    _prepareCharacterDerivedData() {

      if (this.type == "character") {
        this.system.level = (this.system.combatSkill + this.system.nonCombatSkill) - 9;
        this.system.rank = this.items.find(i => i.type === "rank");
        this.system.weapons = this.items.filter(item => item.type === "weapon");
        this.system.equipment = this.items.filter(item => item.type === "equipment");
        this.system.resources = this.items.filter(item => item.type === "resource");
        this.system.medals = this.items.filter(item => item.type === "medal");

        let hp = 3;
        if(this.system.wounds.madeMess) hp--;
        if(this.system.wounds.crippled) hp--;
        if(this.system.wounds.death) hp--;
        
        this.system.hp.value = hp;
      }
      else if (this.type == "alien") {
        this.system.alienHabilities = this.items.filter(item => item.type === "alienHability");

        this.system.hp.value = this.system.hazardSheets.battle.value;
        this.system.hp.max = this.system.hazardSheets.battle.max;
      }
    }

    // Un personaje solo tiene un rango: el nuevo sustituye al anterior y trae su equipo.
    async aplicarRango(rango) {
        const anteriores = this.items.filter(i => i.type === "rank" && i.id !== rango.id).map(i => i.id);
        if (anteriores.length) await this.deleteEmbeddedDocuments("Item", anteriores);
        await this.update({ img: rango.img, "prototypeToken.texture.src": rango.img });
        await this._sincronizarObjetos("equipment", rango.system.equipment);
        await this._sincronizarObjetos("resource", rango.system.resources);
    }

    async _sincronizarObjetos(tipo, lista) {
        const normalizar = texto => texto.trim().toUpperCase();
        const nombres = [...new Set((lista ?? "").split("#").map(normalizar).filter(Boolean))];
        const existentes = new Set(this.items.filter(i => i.type === tipo).map(i => normalizar(i.name)));
        const nuevos = [];
        for (const nombre of nombres) {
            if (existentes.has(nombre)) continue;
            const objeto = await this._buscarObjeto(tipo, nombre, normalizar);
            if (objeto) nuevos.push(objeto.toObject());
        }
        if (nuevos.length) await this.createEmbeddedDocuments("Item", nuevos);
    }

    // Primero los objetos del mundo y después los compendios de tipo Item.
    async _buscarObjeto(tipo, nombre, normalizar) {
        const coincide = i => i.type === tipo && normalizar(i.name) === nombre;
        const local = game.items.find(coincide);
        if (local) return local;
        for (const pack of game.packs.filter(p => p.metadata.type === "Item")) {
            const entrada = (await pack.getIndex()).find(coincide);
            if (entrada) return pack.getDocument(entrada._id);
        }
        return null;
    }
  }
