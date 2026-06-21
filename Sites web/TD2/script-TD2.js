document.addEventListener("DOMContentLoaded", function (){

    //Recherche de produit
    const rechercheProduit= document.querySelector('.header input');

    rechercheProduit.addEventListener("input",function(){
        const recherche=this.value.toLowerCase().trim();
        const articles=document.querySelectorAll('article');
        let pasDeVisible=true;
        articles.forEach(function(article){
            const nomProduit=article.querySelector('h3').textContent.toLowerCase().trim();
            const descProduit=article.querySelector('p:first-of-type').textContent.toLowerCase().trim();

            if (nomProduit.includes(recherche) || descProduit.includes(recherche)){
                article.style.display="block";
                pasDeVisible=false;
            }
            else{
                article.style.display="none";
            }

            let msgNonTrouve=document.getElementById('msgNonTrouve');
            if (pasDeVisible && !msgNonTrouve){
                const msgNonTrouve=document.createElement('p');
                msgNonTrouve.id='msgNonTrouve';
                msgNonTrouve.textContent="Aucun produit trouvé";

                document.querySelector('section').appendChild(msgNonTrouve);
                
            }else if(!pasDeVisible && msgNonTrouve){
                msgNonTrouve.remove();
            }
        });
    });

    // Gestion des statuts de stock
    function appliquerStatut() {
    const articles=document.querySelectorAll('article');
    articles.forEach(function(article){
        const statut = article.querySelector('.statut');

        if (statut.textContent.toLowerCase().includes('en stock')) {
            statut.style.cssText="background-color: #e8f5e9; color: #2e7d32; border: 2px solid #a5d6a7; border-radius:5px;";
        }else if (statut.textContent.toLowerCase().includes('rupture de stock')) {
            statut.style.cssText=`
                background-color: #fce4ec;
                color: #c62828;
                border: 2px solid #ef9a9a; 
                border-radius:5px;`;
        }
    });
}
 
// Appliquer les statuts aux articles existants au chargement
document.querySelectorAll('section article').forEach(appliquerStatut);

//Ajout d'un produit identique à l'ajout d'une regle dans le td1
});