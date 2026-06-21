<script>
  import Board from '../src/components/Board.vue'
  import Formulaire from '../src/components/Formulaire.vue'


  export default {
    name: 'App',
    components : {Board,Formulaire},
    data(){
      return{
        id:JSON.parse(localStorage.getItem('idData')) ?? 0, 
        modif:false,//Savoir si le formulaire est en mode modifié ou non
        form: false,//Savoir si formulaire actif ou non (ajout de quête)
        quetes : JSON.parse(localStorage.getItem('quetesData')) ?? [], //tableau des quêtes sauvegardées
        //Données enregistré pour créer le formulaire de modif
        titreModif:'',
        idModif: -1,
        imgModif:'',
        tachesModif:[],
        avancementModif:''
      }
    },
    methods:{
      //faire apparaitre le formulaire
      accesForm(){
        this.form=!this.form
        this.modif=false
      },
      //ajout d'une quete
      ajoutQuete(newQuete){
        newQuete.id=this.id++
        this.quetes.push(newQuete)
        this.form=false
      },
      miseAJourQuetes(newQuetes){
        this.quetes=newQuetes
      },
      //modifier une quete quand modifier par le form
      modifQuete(newQuete){
        this.modif=false
        const index = this.quetes.findIndex(quete => quete.id===newQuete.id)
        if (index!==-1) this.quetes.splice(index,1,newQuete)
      },
      //recoit une demande de modif de la part du board et associe les valeurs de la quete
      demandeModif(id){
        const queteModif=this.quetes.find(quete => quete.id===id)
        this.titreModif=queteModif.titre
        this.idModif=queteModif.id
        this.imgModif=queteModif.img
        this.tachesModif=queteModif.objectifs
        this.avancementModif=queteModif.avancement
        this.modif=true
        this.form=false
      },
      supprQuete(id){
        this.quetes=this.quetes.filter(quete => quete.id!==id)
        this.modif=false
      },
      //fermeture du pop-up formulaire
      fermer(){
        this.modif=false
        this.form=false
      }
    },
    watch :{
      quetes :{
        deep: true,
        handler(newQuetes){
          localStorage.setItem('quetesData',JSON.stringify(newQuetes))
        }
      },
      id:{
        handler(newId){
          localStorage.setItem('idData',JSON.stringify(newId))
        }
      }
    }
  }
</script>

<template>
  <head>
    <title>Journal de quêtes</title>
    <meta charset="utf-8">
  </head>
  <body>
    
    <h1><span>Journal de quêtes</span></h1>
  
    <Board :quetes="quetes" @update:avancement="miseAJourQuetes($event)" @update:quete="demandeModif"/>
    <button @click="accesForm">Ajouter une quête</button>
    <br>
    <!--Création d'une form en fonction de si le bouton "Ajouter une quête" est cliqué ou si on a une demande de modif-->
    <Formulaire v-if="form && !modif" @add:quete="ajoutQuete($event)" @fermer="fermer" :id="-1" titreP="" imgP="" :tachesP="[]"/>
    <Formulaire v-if="modif && !form" @update:quete="modifQuete($event)" @suppr:quete="supprQuete($event)" @fermer="fermer" :id="idModif" :titreP="titreModif" :imgP="imgModif" :tachesP="tachesModif" :avancement="avancementModif"/>
  </body>
</template>

<!--Style généré par IA-->
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=IM+Fell+English:ital@0;1&display=swap');

/* ── Fond plancher de taverne ── */
body {
  margin: 0;
  min-height: 100vh;
  background:
    repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(120,70,20,0.07) 39px, rgba(120,70,20,0.07) 40px),
    repeating-linear-gradient(0deg,  transparent, transparent 39px, rgba(120,70,20,0.05) 39px, rgba(120,70,20,0.05) 40px),
    #1a0e06;
}

/* ── Chaînes ── */
h1{
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 0 14px;
  margin: 0;
}

/* Trait de chaîne centré au-dessus de l'enseigne */
h1::before {
  content: '';
  display: block;
  width: 2px;
  height: 16px;
  background: repeating-linear-gradient(180deg, #8a6830 0px, #8a6830 3px, #c8a050 3px, #c8a050 6px);
  margin-bottom: 0;
}

/* ── Planche bois clair (corps de l'enseigne) ── */
h1 > span,   /* si vous wrappez le texte dans un span */
h1>span{
  font-family: 'Cinzel Decorative', serif;
  font-size: 18px;
  font-weight: 700;
  color: #2a1204;
  text-transform: uppercase;
  letter-spacing: 5px;
  text-align: center;

  /* Bois clair avec lattes horizontales */
  background:
    repeating-linear-gradient(
      180deg,
      transparent,      transparent 11px,
      rgba(100,55,10,0.12) 11px, rgba(100,55,10,0.12) 12px
    ),
    linear-gradient(180deg, #d4905a 0%, #c07840 20%, #b86830 50%, #c07840 80%, #d09060 100%);

  /* Silhouette forme enseigne avec coins en S via clip-path */
  clip-path: polygon(
    0% 18%, 2% 0%, 8% 7%, 92% 7%, 98% 0%, 100% 18%,
    100% 82%, 98% 100%, 92% 93%, 8% 93%, 2% 100%, 0% 82%
  );

  padding: 20px 64px 18px;
  width: 80%;
  box-sizing: border-box;

  /* Bande sombre en haut pour la plaquette dorée */
  position: relative;
  box-shadow:
    inset 0 2px 10px rgba(0,0,0,0.2),
    inset 0 -2px 8px rgba(0,0,0,0.18);
  text-shadow: 0 1px 0 rgba(255,200,100,0.25);
}

/* Bande sombre en haut de l'enseigne */
h1::after {
  font-family: 'Cinzel Decorative', serif;
  font-size: 9px;
  letter-spacing: 3px;
  color: #3a1e06;

  /* Plaquette dorée */
  background: linear-gradient(180deg, #d4a840 0%, #b88020 40%, #c89030 100%);
  border: 2px solid #8a6010;
  border-radius: 3px;
  padding: 3px 24px;
  box-shadow: inset 0 1px 2px rgba(255,220,100,0.4), 0 2px 4px rgba(0,0,0,0.4);

  position: absolute;
  top: 16px;  /* juste sous les chaînes, dans la bande sombre */
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  text-shadow: none;
}

/* ── Bouton "Ajouter une quête" ── */
button {
  display: block;
  margin: 12px auto 0;
  font-family: 'Cinzel Decorative', serif;
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #f0d080;
  background: linear-gradient(180deg, #7a4010 0%, #4a2008 100%);
  border: 2px solid #9a5820;
  border-bottom-color: #1a0802;
  border-right-color: #3a1406;
  border-radius: 4px;
  padding: 8px 24px;
  cursor: pointer;
  text-shadow: 0 1px 3px rgba(0,0,0,0.8);
  box-shadow: 0 3px 10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,200,80,0.07);
  transition: filter 0.15s, box-shadow 0.15s;
}
button:hover {
  filter: brightness(1.18);
  box-shadow: 0 4px 16px rgba(200,130,40,0.35), inset 0 1px 0 rgba(255,200,80,0.07);
}
</style>