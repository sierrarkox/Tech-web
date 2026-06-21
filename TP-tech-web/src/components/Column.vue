<script>
  import Carte from '../components/Carte.vue'


  export default {
    name: 'Column',
    components:{Carte},
    props:{
        col_avancement: String, //Pour que la colonne sache les éléments à afficher
        quetes: Array //tableau des quêtes
    },
    emits : ['update:avancement','update:quete'],
    methods:{
      changementAvancement(id,newAvancement){
        this.$emit('update:avancement',id, newAvancement)
      },
      modifQuete(id){
        this.$emit('update:quete',id)
      }
    }
  }
</script>

<template>
    <ul v-for="quete in quetes" :key="quete.id">
        <Carte v-if="quete.avancement === col_avancement" :titre="quete.titre" :img="quete.img" :objectifs="quete.objectifs" :avancement="quete.avancement" @update:avancement="changementAvancement(quete.id,$event)" @update:quete="modifQuete(quete.id)"/>
    </ul>
</template>

<!--Style généré par IA-->
<style scoped>
ul {
  list-style: none;
  padding: 0;
  margin: 0 0 10px 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
</style>