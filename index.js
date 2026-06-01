const http = require('http');
const fs = require('fs');
// ascyschronous  me non blocking  


const server = http.createServer((req, res)=>{
    // console.log("chal raha h");
    // we are creating a log 
    const log = `${Date.now()} : ${req.url} - new request received  \n`;
    // if yaha par mai blocking rrquest likhta to mai apne thread fpull ko khatam kar sakta hu , or 
    // mere sare request lambe time ke frease ho jaynge 
    fs.appendFileSync('./log.txt',log );
        switch(req.url){
            case '/': res.end("homepage");
            break;
            case '/about': res.end(" i am vikram bharti and i am a software developer");
            break;
            
            default: res.end("page not defined 404");
        }

    
});



server.listen(8000, ()=>{
    console.log("server is running on port 8000");
});
