document.addEventListener("DOMContentLoaded", function (){
   


    const tabAlerte =[
        {id: "001",date:"03/05/2026",ip:"192.168.1.10",port:"80",type:"Intrusion",securite:"Elevée", action:"Bloquer"},
        {id: "002",date:"03/05/2026",ip:"10.0.0.5",port:"130",type:"Scan de port",securite:"Moyenne", action:"Autoriser"}
    ];

    const formulaire=document.getElementById("formulaire");
    const bodyTab=document.getElementById("bodyTab");

    afficherBodyTab();

    formulaire.addEventListener("submit",function(event){
        event.preventDefault();

        const ip=document.getElementById("ip_source").value;
        const type=document.getElementById("type").value;
        const severite=document.getElementById("severite").value;
        const port=document.getElementById("port").value;
        const action=document.getElementsByName("action")[0].value;

        const date = new Date();

        const alerte={id:String(tabAlerte.length + 1).padStart(3, "0"),date: date.getDate()+"/"+(date.getMonth()+1)+"/"+date.getFullYear(),ip:ip,port:port,type:type,securite:severite,action:action};
        tabAlerte.push(alerte);
        alert("Alerte de sécurité ajouté");


        afficherBodyTab();

        formulaire.reset();
    });



    function afficherBodyTab(){
        bodyTab.innerHTML="";
        tabAlerte.forEach(function(ele){
            const tr = document.createElement("tr");
            tr.innerHTML= `
                        <td>${ele.id}</td>
                        <td>${ele.date}</td>
                        <td>${ele.ip}</td>
                        <td>${ele.port}</td>
                        <td>${ele.type}</td>
                        <td>${ele.securite}</td>
                        <td>${ele.action}</td>
                        `;
            bodyTab.appendChild(tr);
        });

    }
});