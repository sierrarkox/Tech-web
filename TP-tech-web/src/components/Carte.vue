<script>

  export default {
    name:'Carte',
    props : { //paramètres de la quête
      id: Int16Array,
      titre: String,
      img : String,
      objectifs: Array,
      avancement: String
    },
    emits : ['update:avancement','update:quete'],
    methods:{
      changementAvancement(event){
        this.$emit('update:avancement',event.target.value)
      },
      modifQuete(){
        this.$emit('update:quete')
      },
      //2 prochaines méthodes pour le style, généré par IA
      onMouseMove(e) {
        const card = this.$refs.quete
        const rect = card.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dx = (e.clientX - cx) / (rect.width / 2)
        const dy = (e.clientY - cy) / (rect.height / 2)
        const rotX = (-dy * 12).toFixed(2)
        const rotY = (dx * 12).toFixed(2)
        const mx = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1)
        const my = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1)
        card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.04)`
        card.style.setProperty('--mx', mx + '%')
        card.style.setProperty('--my', my + '%')
        card.style.setProperty('--rot-x', rotX + 'deg')
        card.classList.add('hovered')
      },
      onMouseLeave() {
        const card = this.$refs.quete
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)'
        card.classList.remove('hovered')
      }
    }

  }

</script>

<template>
  <div class="carte-wrapper">
    <div class="quete" ref="quete" @mousemove="onMouseMove" @mouseleave="onMouseLeave">
      <!-- Éléments décoratifs générés par IA-->
      <div class="holo-layer"></div>
      <div class="stain stain-1"></div>
      <div class="stain stain-2"></div>
      <div class="stain stain-3"></div>
      <span class="card-corner tl">{{ id }}</span>
      <span class="card-corner br">{{ id }}</span>

      <div class="card-inner">
        <div class="ornament-top">— ✦ —</div>
        <h3>{{titre}}</h3><br>
        <div class="card-img-frame">
          <img :src="img" alt="Illustration de la quête" /> <!--Le choix de l'image est limité aux images dans le dossier public 
          mais on pourrait imaginer implémenter la possibilité de rajouter des images dans le fichier ou d'en prendre depuis une url-->
        </div>
        <div class="divider">✦ · · · ✦</div>
        <ul class="objectifs">
          <li v-for="tache in objectifs" :key="tache.id">{{tache.nom}}</li>
          Avancement : 
          <select :value=avancement @change="changementAvancement">
              <option selected="selected">Disponible</option>
              <option>En cours</option>
              <option>Terminée</option>
              <option>Echouée</option>
          </select>
        </ul>
        <div class="card-footer">Que les dieux guident vos pas</div>
        <button class="btn-modif" @click="modifQuete">✦ Modifier</button>
      </div>
    </div>
  </div>
</template>

<!--CSS entièrement généré par IA-->
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=IM+Fell+English:ital@0;1&display=swap');

.carte-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem 0.5rem;
  perspective: 900px;
}

.quete {
  position: relative;
  width: 260px;
  border-radius: 16px;
  cursor: pointer;
  transform-style: preserve-3d;
  transition: transform 0.08s ease-out, box-shadow 0.08s ease-out;
  will-change: transform;
  background: linear-gradient(160deg, #f8efd4 0%, #e8d4a0 60%, #d4b870 100%);
  box-shadow:
    0 20px 60px rgba(0,0,0,0.55),
    0 8px 20px rgba(0,0,0,0.35),
    inset 0 0 0 2px rgba(180,130,60,0.7),
    inset 0 0 0 5px rgba(100,60,10,0.15);
}

/* Trame parchemin */
.quete::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(160,110,40,0.04) 2px,
    rgba(160,110,40,0.04) 4px
  );
  pointer-events: none;
  z-index: 2;
}

/* Reflet lumineux qui suit la souris */
.quete::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background: radial-gradient(ellipse at var(--mx, 50%) var(--my, 30%), rgba(255,240,180,0.5) 0%, transparent 65%);
  mix-blend-mode: screen;
  pointer-events: none;
  z-index: 10;
  opacity: 0;
  transition: opacity 0.25s;
}

.quete.hovered::after {
  opacity: 1;
}

/* Couche holographique arc-en-ciel */
.holo-layer {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background: linear-gradient(
    calc(var(--rot-x, 0deg) * 3 + 135deg),
    rgba(200,80,80,0.08),
    rgba(200,160,50,0.08),
    rgba(80,200,120,0.08),
    rgba(80,120,220,0.08),
    rgba(180,80,200,0.08)
  );
  pointer-events: none;
  z-index: 9;
  opacity: 0;
  transition: opacity 0.25s;
}

.quete.hovered .holo-layer {
  opacity: 1;
}

/* Taches de vieillissement */
.stain {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}
.stain-1 { width: 80px; height: 60px; top: 40%; left: -10px; background: rgba(100,60,10,0.07); transform: rotate(-20deg); }
.stain-2 { width: 50px; height: 50px; bottom: 20%; right: 5px; background: rgba(80,40,0,0.06); }
.stain-3 { width: 30px; height: 20px; top: 10%; right: 15%; background: rgba(120,80,20,0.09); transform: rotate(10deg); }

/* Numéros aux coins */
.card-corner {
  position: absolute;
  font-family: 'Cinzel Decorative', serif;
  font-size: 10px;
  color: #7a4a10;
  line-height: 1;
  z-index: 4;
}
.card-corner.tl { top: 8px; left: 10px; }
.card-corner.br { bottom: 8px; right: 10px; transform: rotate(180deg); }

.card-inner {
  position: relative;
  z-index: 3;
  padding: 18px 16px 20px;
}

.ornament-top {
  text-align: center;
  font-size: 13px;
  color: #9a5a18;
  letter-spacing: 4px;
  margin-bottom: 6px;
}

.quete h3 {
  font-family: 'Cinzel Decorative', serif;
  font-size: 12px;
  font-weight: 700;
  color: #3a1e06;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin: 0 0 10px;
  text-shadow: 0 1px 0 rgba(255,220,130,0.6);
  line-height: 1.4;
}

.card-img-frame {
  position: relative;
  margin: 0 auto 12px;
  width: 210px;
  height: 135px;
  border: 2px solid #6b4010;
  box-shadow: inset 0 0 10px rgba(40,20,0,0.6), 0 2px 8px rgba(0,0,0,0.4);
  background: #1e0e02;
  overflow: hidden;
}

.card-img-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.88;
  display: block;
}

.divider {
  text-align: center;
  font-size: 10px;
  color: #9a6a28;
  letter-spacing: 4px;
  margin: 0 0 10px;
}

.objectifs {
  list-style: none;
  padding: 8px 12px;
  margin: 0;
  font-family: 'IM Fell English', serif;
  font-size: 13px;
  color: #2e1804;
  border: 1px solid rgba(130,80,20,0.35);
  background: rgba(200,150,60,0.1);
  border-radius: 4px;
}

.objectifs li {
  padding: 4px 0;
  display: flex;
  align-items: flex-start;
  gap: 7px;
  border-bottom: 1px dashed rgba(140,90,30,0.25);
}
.objectifs li:last-child { border-bottom: none; }
.objectifs li::before {
  content: '✦';
  color: #b87828;
  font-size: 9px;
  margin-top: 3px;
  flex-shrink: 0;
}

.objectifs select {
  display: block;
  margin-top: 8px;
  width: 100%;
  padding: 5px 28px 5px 10px;
  font-family: 'IM Fell English', serif;
  font-style: italic;
  font-size: 13px;
  color: #2e1804;
  background-color: #eddfa8;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%238a5a18'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  border: 1px solid rgba(130,80,20,0.5);
  border-radius: 3px;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s, background-color 0.2s;
}
.objectifs select:hover { border-color: rgba(130,80,20,0.9); background-color: #e0ca88; }
.objectifs select:focus { border-color: #8a5a18; box-shadow: 0 0 0 2px rgba(130,80,20,0.2); }

.card-footer {
  text-align: center;
  font-family: 'IM Fell English', serif;
  font-style: italic;
  font-size: 11px;
  color: #7a4a10;
  margin-top: 12px;
  opacity: 0.7;
}

.btn-modif {
  display: block;
  margin: 12px auto 0;
  padding: 6px 18px;
  font-family: 'Cinzel Decorative', serif;
  font-size: 10px;
  letter-spacing: 1px;
  color: #f5e6c8;
  background: linear-gradient(160deg, #6b3a10, #3a1e06);
  border: 1px solid rgba(180,130,60,0.5);
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s;
}
.btn-modif:hover {
  background: linear-gradient(160deg, #8a5020, #4a2a0a);
  box-shadow: 0 0 12px rgba(200,150,60,0.4);
}
</style>