<script>
export default {
  data() {
    return {
      recherche:'',
      produits:[
        {id: "1",titre:"Clavier mécanique",img:"/clavier.jpg",desc:"Clavier RGB avec switches rapides pour gaming et bureautique.",prix:"79€",statut:"En stock"},
        {id: "2",titre:"Souris ergonomique",img:"/souris.jpg",desc:"Souris sans fil avec précision haute performance.",prix:"39€",statut:"Rupture de stock"},
        {id: "3",titre:"Ecran 24 pouces",img:"/ecran.jpg",desc:"Ecran full HD idéal pour le travail et le multimédia",prix:"149€",statut:"En stock"},
      ]
    }
  },
  computed: {
        produitsFiltres() {
            const input = this.recherche.toLowerCase().trim();
            if (!input) return this.produits;

            const newProduits=this.produits.filter(p => p.titre.toLowerCase().includes(input) || p.desc.toLowerCase().includes(input));
            return newProduits;
        }
    },
}

</script>

<template>
  <head>
        <meta charset="utf-8">
        <title>Gestionnaire de Stock</title>
    </head>

    <body>
        <div class="header">
            <h1>Gestionnaire de Stock</h1>
            <nav>
                <ul>
                    <li><a href="#TD2 - phase 2.html">accueil</a></li>
                    <li><a href="#phase-1-clavier.html">clavier</a></li>
                    <li><a href="#phase-1-souris.html">souris</a></li>
                    <li><a href="#phase-1-ecran.html">ecran</a></li>
                </ul>
            </nav><br>
            <input type="search" placeholder="Rechercher un produit" v-model="recherche"/>
        </div>
        <section v-if="produitsFiltres">
        <article v-for="produit in produitsFiltres" :key="produit.id">
            <h3>{{ produit.titre }}</h3>
            <img :src=produit.img width="200">
            <p>{{produit.desc}}</p>
            <p>Prix : {{ produit.prix }}</p>
            <p v-if="produit.statut==='En stock'" class="stock">Stock : En stock</p>
            <p v-if="produit.statut==='Rupture de stock'" class="rupture">Stock : Rupture de stock</p>
        </article>
        </section>
        <section v-if="produitsFiltres.length==0">
          <p>Aucun produit trouvé.</p>
        </section>
    <!--Ajout d'un produit dynamiquement identique à l'ajout de règles dans le td1-->

    </body>
</template>

<style scoped>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}
body{
    background-color: #f0f0f0;
}

/* ===== HEADER ===== */
h1{
 font-weight:bold;
 margin-left:15px;
}
.header{
    padding: 15px 20px;
    display:flex;
    background-color: #1a3a8f;
    align-items:center;
    color:white;
    flex-wrap:wrap;
    justify-content:space-between;
}

.header input{
    padding: 6px 12px;
    border :none;
    border-radius: 5px;
    width:200px;
    outline:none;
    margin: 15px
}

/* ===== GRILLE DE PRODUITS ===== */
section{
    display:grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
}

/* ===== ARTICLES ===== */
section article{
    margin:20px;
    text-align:center;
    border-radius:20px;
    background-color:white;;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}
article:hover{
    box-shadow: 0px 0px 5px 2px #161718;
}
section article img{
    margin:10px;
}
h3{
    font-weight:bold;
    margin:10px;
}
p{
    margin:10px;
}

article p:nth-of-type(2){
    color:#1a3a8f;
}



/* ===== NAV ===== */
nav ul {
    list-style: none;
    display: flex;
    gap: 15px;
}

nav ul li a {
    color: white;
    text-decoration: none;
    font-size: 0.95rem;
}

nav ul li a:hover {
    text-decoration: underline;
}
article .stock{
    background-color:#e8f5e9;
    color: #2e7d32;
    font-weight:bold;
    padding:5px;
    border: 2px solid #a5d6a7;
    border-radius:5px;
}
article .rupture{
    background-color: #fce4ec !important;
    color: #c62828 !important;
    border: 2px solid #ef9a9a !important;
}
</style>
