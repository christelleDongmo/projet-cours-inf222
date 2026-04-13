const http=require('http'); //importation du module http dans node
const server=http.createServer((req,res)=> { //creation du serveur
    res.writeHead(200,{"content-type":"text/plain"});
    res.end("HELLO!!! CECI EST MON PREMIER SERVEUR.");
});
server.listen(3000,()=>{console.log("serveur lance sur http://localhost:3000");}); //port qui va definir le serveur