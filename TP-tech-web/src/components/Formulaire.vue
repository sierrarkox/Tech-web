<script>
    export default {
    name: 'Formulaire',
    props :{//données transmises lors d'une modif
      id:Number,
      titreP: String,
      imgP: String,
      tachesP: Array,
      avancement: String
    },
    data(){
      return{
        idTache: this.tachesP.length ?? 0,
        titre: this.titreP,
        img:this.imgP,
        taches:[...(this.tachesP ?? [])]
      }
    },
    
    emits:['add:quete','update:quete','suppr:quete','fermer'],
    methods: {
      //gestion des taches de la quete
      ajoutTacheVide(){
        this.taches.push({id:this.idTache++,nom:""})
      },
      supprTache(idSup){
        if (this.taches.length>1){
          const index = this.taches.findIndex(t => t.id===idSup)
          if (index!==-1) this.taches.splice(index,1)
        }
        else {
          this.taches=[]
        }
          idTache--
      },
      //transmettre l'action à effectuer et la nouvelle quete à l'app
      ajoutQuete(){
        this.$emit('add:quete',{id:-1,titre:this.titre,img:this.img,objectifs:this.taches,avancement:"Disponible"})
      },
      modifQuete(){
        this.$emit('update:quete',{id:this.id,titre:this.titre,img:this.img,objectifs:this.taches,avancement:this.avancement})
      },
      supprQuete(){
        this.$emit('suppr:quete',this.id)
      },
      fermer(){
        this.$emit('fermer')
      }
    }
  }
</script>

<template>
<div class="form-overlay">
  <div class="form-panel">
    <button class="btn-fermer" @click="fermer">X</button>

    <h2>Création de quête</h2>
    <h2>Titre :</h2>
    <input v-model="titre">
    <h2>Choisir une image (/skeleton.jpg, /dragon.jpg ou /orc.jpg):</h2>
    <input v-model="img">
    <h2>Liste des tâches :</h2>
    <div class="listeTaches" v-for="tache in taches" :key="tache.id">
      <input v-model="tache.nom"><button @click="supprTache(tache.id)">X</button>
    </div>
    <button @click="ajoutTacheVide">Ajouter tâche</button><br>
    <button v-if="id==-1" @click="ajoutQuete" :disabled="!titre">Ajouter la quête</button>
    <button v-if="id!=-1" @click="modifQuete" :disabled="!titre">Modifier la quête</button>
    <button class="btn-danger" v-if="id!=-1" @click="supprQuete" >Supprimer la quête</button>
    <p v-if="!titre">Veuillez entrer un titre !</p>
  </div>
</div>
</template>

<!--Style généré par IA-->
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=IM+Fell+English:ital@0;1&display=swap');

/* ── Overlay centré ── */
:host, div:first-child {
  /* Pas de wrapper dans votre template, on cible le composant directement */
}

/* On utilise un pseudo-wrapper via le composant racine */
/* Ajoutez class="formulaire-wrap" sur un <div> englobant dans votre template,
   ou appliquez ces styles directement en wrappant dans App.vue avec position:fixed */

/* Si vous ajoutez un <div class="form-overlay"> dans le template : */
.form-overlay {
  position: fixed;
  inset: 0;
  background: rgba(8, 4, 0, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  backdrop-filter: blur(2px);
}

/* ── Parchemin ── */
.form-panel {
  width: 340px;
  max-width: 94vw;
  max-height: 88vh;
  overflow-y: auto;
  padding: 22px 20px 20px;
  border-radius: 6px;

  background:
    repeating-linear-gradient(
      0deg,
      transparent,      transparent 23px,
      rgba(140,90,30,0.07) 23px, rgba(140,90,30,0.07) 24px
    ),
    linear-gradient(160deg, #f4e8c0 0%, #e8d490 60%, #dcc870 100%);

  border: 3px solid #8a5018;
  border-bottom-color: #3a1806;
  border-right-color: #4a2208;
  box-shadow:
    0 20px 60px rgba(0,0,0,0.75),
    inset 0 0 0 1px rgba(255,210,120,0.2);
  color: #2e1804;
}

/* Ornement et titre */
.form-panel::before {
  content: '— ✦ —';
  display: block;
  text-align: center;
  font-size: 11px;
  color: #9a6428;
  letter-spacing: 4px;
  margin-bottom: 4px;
}

/* Labels h2 */
h2 {
  font-family: 'Cinzel Decorative', serif;
  font-size: 9px;
  font-weight: 700;
  color: #6a3a10;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin: 12px 0 4px;
}
h2:first-of-type {
  margin-top: 0;
  text-align: center;
}

/* Inputs */
input {
  width: 100%;
  box-sizing: border-box;
  padding: 7px 10px;
  font-family: 'IM Fell English', serif;
  font-size: 13px;
  color: #2e1804;
  background: rgba(180,130,50,0.13);
  border: 1px solid rgba(130,80,20,0.4);
  border-bottom-color: rgba(80,40,5,0.55);
  border-right-color: rgba(80,40,5,0.45);
  border-radius: 3px;
  outline: none;
  transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
}
input:focus {
  border-color: #8a5a18;
  background: rgba(200,150,60,0.2);
  box-shadow: 0 0 0 2px rgba(130,80,20,0.18);
}

/* Ligne tâche */
.listeTaches {
  display: flex;
  gap: 6px;
  margin-bottom: 6px;
  align-items: center;
}
.listeTaches input {
  flex: 1;
}

/* Bouton ✕ fermer (coin haut droit) */
.btn-fermer {
  top: 10px;
  right: 12px;
  font-family: 'Cinzel Decorative', serif;
  font-size: 11px;
  color: #8a4a10;
  background: linear-gradient(180deg, #7a4010 0%, #3a1e06 100%);
  border: 1.5px solid rgba(130,80,20,0.35);
  border-radius: 3px;
  width: 26px;
  height: 26px;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s, color 0.15s;
  box-shadow: none;
  margin: 0;
}
.btn-fermer:hover {
  background: rgba(130,80,20,0.15);
  color: #4a1e06;
}

/* Tous les boutons sauf le bouton fermer*/
button:not(.btn-fermer) {
  font-family: 'Cinzel Decorative', serif;
  font-size: 9px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #f0d080;
  background: linear-gradient(180deg, #7a4010 0%, #3a1e06 100%);
  border: 1.5px solid #9a5820;
  border-bottom-color: #1a0802;
  border-right-color: #3a1406;
  border-radius: 3px;
  padding: 6px 14px;
  cursor: pointer;
  text-shadow: 0 1px 3px rgba(0,0,0,0.8);
  box-shadow: 0 2px 6px rgba(0,0,0,0.4);
  margin-top: 8px;
  transition: filter 0.15s, box-shadow 0.15s;
}
button:hover:not(:disabled) {
  filter: brightness(1.2);
  box-shadow: 0 2px 12px rgba(200,140,40,0.35);
}
button:disabled {
  opacity: 0.38;
  cursor: not-allowed;
  filter: none;
}

/* Bouton X de suppression de tâche (petit, dans .listeTaches) */
.listeTaches button {
  padding: 5px 9px;
  margin-top: 0;
  flex-shrink: 0;
}

/* Bouton "Supprimer la quête" : rouge sombre 
button:last-of-type[v-if] {
  background: linear-gradient(180deg, #6a1010 0%, #2a0606 100%);
  border-color: #8a2020;
  border-bottom-color: #200202;
  color: #f0a0a0;
}*/
/* Alternative plus fiable : ajoutez class="btn-danger" sur ce bouton */
.btn-danger {
  background: linear-gradient(180deg, #6a1010 0%, #2a0606 100%) !important;
  border-color: #8a2020 !important;
  border-bottom-color: #200202 !important;
  color: #f0a0a0 !important;
}
.btn-danger:hover:not(:disabled) {
  box-shadow: 0 2px 12px rgba(200,60,60,0.35) !important;
}

/* Message d'erreur */
p {
  font-family: 'IM Fell English', serif;
  font-style: italic;
  color: #b03030;
  font-size: 12px;
  margin-top: 8px;
  text-align: center;
}

/* Scrollbar parchemin */
.form-panel::-webkit-scrollbar { width: 5px; }
.form-panel::-webkit-scrollbar-track { background: rgba(100,60,10,0.1); border-radius: 3px; }
.form-panel::-webkit-scrollbar-thumb { background: rgba(100,60,10,0.35); border-radius: 3px; }
.form-panel::-webkit-scrollbar-thumb:hover { background: rgba(100,60,10,0.55); }
</style>