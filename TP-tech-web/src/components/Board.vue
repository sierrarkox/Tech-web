<script>
  import Column from '../components/Column.vue'
  
  export default {
    name: 'Board',
    components:{Column},
    data(){
      return {
        
      }
    },
    props:{
      quetes :Array//tableau des quêtes
    },
    emits : ['update:avancement','update:quete'],
    methods : {
      changementAvancement (id,newAvancement){
        const queteModif=this.quetes.find(quete => quete.id===id)
        queteModif.avancement=newAvancement
        this.$emit('update:avancement',this.quetes)
      },
      modifQuete(id){
        this.$emit('update:quete',id)
      }
    }
  }
</script>

<template>
    <div class="Board">
      <!--Création des quatres colonnes manuellement(elles auraient pu être créé avec un v-for)-->
        <div class="Colonne">
            <h2>Disponible</h2>
            <Column col_avancement="Disponible" :quetes="quetes" @update:avancement="changementAvancement" @update:quete="modifQuete"/>
        </div>
        <div class="Colonne">
            <h2>En cours</h2>
            <Column col_avancement="En cours" :quetes="quetes" @update:avancement="changementAvancement" @update:quete="modifQuete"/>
        </div>
        
        <div class="Colonne">
            <h2>Terminée</h2>
            <Column col_avancement="Terminée" :quetes="quetes" @update:avancement="changementAvancement" @update:quete="modifQuete"/>
        </div>
        
        <div class="Colonne">
            <h2>Echouée</h2>
            <Column col_avancement="Echouée" :quetes="quetes" @update:avancement="changementAvancement" @update:quete="modifQuete"/>
        </div>
        
    </div>
</template>

<!--Style généré par IA-->
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=IM+Fell+English:ital@0;1&display=swap');

/* ── Grand tableau d'affichage en bois ── */
.Board {
  display: flex;
  flex-direction: row;
  gap: 0;
  min-height: calc(100vh - 120px);
  margin: 0 10px;
  position: relative;

  /* Bois clair avec grain horizontal */
  background:
    repeating-linear-gradient(
      180deg,
      transparent,      transparent 14px,
      rgba(100,55,10,0.09) 14px, rgba(100,55,10,0.09) 15px
    ),
    linear-gradient(180deg, #c8904a 0%, #b87838 30%, #c08040 70%, #d09858 100%);

  /* Cadre bois foncé sculpté */
  border: 8px solid #5a2e0a;
  border-radius: 6px;
  box-shadow:
    0 0 0 3px #3a1606,          /* liseré très sombre */
    0 10px 36px rgba(0,0,0,0.65),
    inset 0 0 30px rgba(0,0,0,0.12);

  overflow: hidden;
}

/* Coins en fer forgé (cercles sombres aux 4 angles) */
.Board::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle 16px at 14px 14px,                       #2a1206 58%, transparent 59%),
    radial-gradient(circle 16px at calc(100% - 14px) 14px,          #2a1206 58%, transparent 59%),
    radial-gradient(circle 16px at 14px calc(100% - 14px),          #2a1206 58%, transparent 59%),
    radial-gradient(circle 16px at calc(100% - 14px) calc(100% - 14px), #2a1206 58%, transparent 59%);
  pointer-events: none;
  z-index: 10;
}

/* ── Colonnes ── */
.Colonne {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 14px 8px 20px;
  position: relative;
  min-height: 100%;
}

/* Séparateur vertical : baguette de bois clouée */
.Colonne + .Colonne {
  border-left: 5px solid #5a2e0a;
  box-shadow: inset 3px 0 8px rgba(0,0,0,0.2);
}

/* ── En-tête de colonne ── */
.Colonne h2 {
  width: 100%;
  font-family: 'Cinzel Decorative', serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  text-align: center;
  margin: 0 0 14px;
  padding: 7px 8px 8px;
  border-radius: 3px;

  background: linear-gradient(180deg, #4a2008 0%, #2e1004 100%);
  border-top: 5px solid #7a4018;
  border-bottom: 3px solid #140602;
  box-shadow: 0 2px 8px rgba(0,0,0,0.45);
  text-shadow: 0 1px 3px rgba(0,0,0,0.9);
}

/* Couleur par statut */
.Colonne:nth-child(1) h2 { color: #a0d860; border-top-color: #487820; }
.Colonne:nth-child(2) h2 { color: #f0c840; border-top-color: #987020; }
.Colonne:nth-child(3) h2 { color: #60c890; border-top-color: #207048; }
.Colonne:nth-child(4) h2 { color: #d07070; border-top-color: #782828; }

/* Petite punaise décorative */
.Colonne h2::before {
  content: '✦';
  display: block;
  font-size: 8px;
  margin-bottom: 3px;
  opacity: 0.45;
  letter-spacing: 0;
}
</style>