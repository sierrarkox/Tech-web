<script>
let id = 3
const date = new Date()

export default {
  data() {
    return {
      newRegle: '',
      bodyTab: [
        {id: "1",date:"03/05/2026",ip:"192.168.1.10",port:"80",type:"Intrusion",securite:"Elevée", action:"Bloquer"},
        {id: "2",date:"03/05/2026",ip:"10.0.0.5",port:"130",type:"Scan de port",securite:"Moyenne", action:"Autoriser"}
      ]
    }
  },
  methods: {
    addRegle() {
      this.bodyTab.push({id:id++,date: date.getDate()+"/"+(date.getMonth()+1)+"/"+date.getFullYear(),ip:this.ip_source,port:this.port,type:this.type,securite:this.severite,action:this.action})
      this.newRegle = ''
    }
  }
}
</script>

<template>
  <head>
    <meta charset="utf-8">
    <title>Serveur Sécurité - Monitoring</title>
  </head>
  <div class="header">
      <img src="/logo.jpg" alt="Logo" width="100"/>
      <h1>Serveur Sécurité - Monitoring</h1>
  </div>
  <article>
  <h2>Règles</h2>
  <table id="tableau">
    <thead>
      <tr>
        <th>ID</th>
        <th>Date Ajout</th>
        <th>IP Source</th>
        <th>Port</th>
        <th>Type</th>
        <th>Sécurité</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="regle in bodyTab" :key="regle.id">
        <td>{{regle.id}}</td>
        <td>{{regle.date}}</td>
        <td>{{regle.ip}}</td>
        <td>{{regle.port}}</td>
        <td>{{regle.type}}</td>
        <td>{{regle.securite}}</td>
        <td>{{regle.action}}</td>
      </tr>
    </tbody>
  </table>

  </article>

  <article>
  <h2>Ajouter une règle</h2>
  <form @submit.prevent="addRegle">
    Port : {{ port }}
    <input v-model="port" required/><br>

    Ip Source : {{ ip_source }}
    <input required type="text" minlength="7" maxlength="15" name="ip_source" id="ip_source" pattern="^(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])(\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}$" v-model="ip_source" /><br>

    Type : {{ type }}
    <select v-model="type">
      <option>Intrusion</option>
      <option>Scan de port</option>
    </select><br>

    Sévérité : {{ severite }}
    <select v-model="severite">
      <option>Faible</option>
      <option>Moyenne</option>
      <option>Elévée</option>
    </select>

    <div>Action : {{ action }}</div>
    <input type="radio" id="action1" value="Autoriser" name="action" v-model="action" />
    <label for="Autoriser">Autoriser</label>

    <input type="radio" id="action2" value="Bloquer" name="action" v-model="action" />
    <label for="Bloquer">Bloquer</label> <br>

    <button>Ajouter</button>
  </form>
  </article>

  <article>
  <h2>Veille sécurité</h2>
  <h3>Nouvelle faille détecté</h3>
  <p>Une vulnérabilité critique a été identifiée sur certains serveurs web.</p>
  <a href="">Lire le rapport</a>

  <h3>Mise à jour de sécurité</h3>
  <p>Un correctif important est disponible pour les systèmes linux.</p>
  <a href="">Voir les détails</a>
  </article>
</template>

<style scoped>
body{
    font-family:'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
    margin: 50px;
    padding: 20px;
    background-color:blueviolet;
}

.header{
    display: flex;
    padding: 20px;
    gap:30px;
    background-color: red;
    color: aquamarine;
}

table{
    
    border-style: groove;
    border-color: aquamarine;
    border-radius: 5px;
    width: 100%;
}

table th{
    background-color:brown;
    color: aliceblue;
    font-family: 'Courier New', Courier, monospace;
}

table td{
    background-color: aliceblue;
    color: cadetblue;
}

form button{
    background-color: yellow;
    color:blue;
}

h1{
    font-family:'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
}
</style>
