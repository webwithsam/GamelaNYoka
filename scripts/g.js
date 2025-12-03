// language 
 const swahili ={
    points:"Pointi :",
    level:"Hatua :",
    gamename:"the Nyoka2",
    speed:"spidi :",
    michezo:"michezo",
    kwisha:"kwisha",
    anzaupya:"Anza Upya",
    ondoa:"Ondoa",
    pause:"Bofya mishale key kuendelea",
    sauti:"Sauti",
    sautiyapop:"Sauti ya pop",
    sautiyakusimama:"Sauti ya kusimama",
    sautiyakwisha:"sauti ya mchezo kwisha",
    design:"Dizaini",
    pakuchezea:"Pakuchezea",
    nyoka:"Nyoka",
    chakula:"Chakula",
    lugha:"Lugha",
    reset:"kama mwanzo",
    save:"kubali"
    } ;
 const english ={
        points:"Points :",
        level:"level :",
        gamename:"the Snake2",
        speed:"Speed :",
        michezo:"Game",
        kwisha:"Over",
        anzaupya:"start Again",
        ondoa:"quit",
        pause:"Press arrow key to continue",
        sauti:"Sound",
        sautiyapop:"Pop Sound",
        sautiyakusimama:"Pause Sound",
        sautiyakwisha:"GameOver Sound",
        design:"Design",
        pakuchezea:"PlayGround",
        nyoka:"Snake",
        chakula:"Food",
        lugha:"Language",
        reset:"Reset",
        save:"Save"
        } 

// muziki
let backmusic = document.querySelector('.full')
let eat = document.querySelector('.nyokakula')
let kwisha = document.querySelector('.mchezokwisha')
let ss;
let gameHeight;
let gameWidth;
let py = 0;
let px = 0;
let wid,hei;
let i=0;
const tembea = 10;
let vipandeVyanyoka = 0;
let muda = 437
const inayofutwaNyoka =[[]]
let nyokaWengine
 let bango = document.querySelector('.simama');
const kichwaChanyoka = document.querySelector('.nyoka');
let disp = document.querySelector('.display');
let points = "000"
let swa = false;
let d;
let settingOn = true;
let value;
let pop
let simamasound = 0.5
let kwishasound
let level = 0
let nyoka1 = false;
let nyokacolor;

sam();  
lunga("swa")
changecolor()


addEventListener("resize",sam);
document.querySelector('.setting').addEventListener("click",setting);
document.querySelector('.savesetting').addEventListener("click",settingSave);
document.querySelector('.langanzaupya').addEventListener("click",windowreload);
document.querySelector('.langondoa').addEventListener("click",windowclose);

addEventListener("keyup",ongozaNyoka);

// for game over 
 function windowreload(){location.reload();}
function windowclose(){window.close();}
// contorl activity in game over 
 function controlKeypress(event){
    event.preventDefault()  
    event.stopPropagation() 
} 
    // function setting page   
function setting(){
    if(settingOn == true){
        clearInterval(ss) 
        document.querySelector('.SETTING').style.visibility ="visible";
        settingOn = false;
    }
    else{
        document.querySelector('.SETTING').style.visibility ="hidden";
        settingOn = true;
    }
        
    }
function settingSave(){       
         value = document.querySelector('.select').value
        document.querySelector('.SETTING').style.visibility ="hidden";
         lunga(value)
         changecolor()
         sauti()


    } 
function lunga(value2){

        if(value2 == "swa"){
            document.querySelector('.langpoint').innerHTML =`${swahili.points}`;
            document.querySelector('.langlevel').innerHTML =`${swahili.level}`;
            document.querySelector('.langgamename').innerHTML =`${swahili.gamename}`;
            document.querySelector('.langspeed').innerHTML =`${swahili.speed}`;
            document.querySelector('.nenolachini').innerHTML =`${swahili.pause}`;
            document.querySelector('.langgamename').innerHTML =`${swahili.gamename}`;
            document.querySelector('.langmchezo').innerHTML =`${swahili.michezo}`;
            document.querySelector('.langkwisha').innerHTML =`${swahili.kwisha}`;
            document.querySelector('.langanzaupya').innerHTML =`${swahili.anzaupya}`;
            document.querySelector('.langondoa').innerHTML =`${swahili.ondoa}`;
            document.querySelector('.langsauti').innerHTML =`${swahili.sauti}`;
            document.querySelector('.langpopsound').innerHTML =`${swahili.sautiyapop}`;
            document.querySelector('.langsimamasound').innerHTML =`${swahili.sautiyakusimama}`;
            document.querySelector('.langoversound').innerHTML =`${swahili.sautiyakwisha}`;
            document.querySelector('.langdesign').innerHTML =`${swahili.design}`;
            // document.querySelector('.langsauti').innerHTML =`${swahili.}`;
            document.querySelector('.langplayground').innerHTML =`${swahili.pakuchezea}`;
            document.querySelector('.langnyoka').innerHTML =`${swahili.nyoka}`;
            document.querySelector('.langchakula').innerHTML =`${swahili.chakula}`;
            document.querySelector('.langlugha').innerHTML =`${swahili.lugha}`;
            document.querySelector('.langreset').innerHTML =`${swahili.reset}`;
            document.querySelector('.langsave').innerHTML =`${swahili.save}`;

        
        }
        else{
            document.querySelector('.langpoint').innerHTML =`${english.points}`;
            document.querySelector('.langlevel').innerHTML =`${english.level}`;
            document.querySelector('.langgamename').innerHTML =`${english.gamename}`;
            document.querySelector('.langspeed').innerHTML =`${english.speed}`;
            document.querySelector('.nenolachini').innerHTML =`${english.pause}`;
            document.querySelector('.langgamename').innerHTML =`${english.gamename}`;
            document.querySelector('.langmchezo').innerHTML =`${english.michezo}`;
            document.querySelector('.langkwisha').innerHTML =`${english.kwisha}`;
            document.querySelector('.langanzaupya').innerHTML =`${english.anzaupya}`;           
            document.querySelector('.langondoa').innerHTML =`${english.ondoa}`;
            document.querySelector('.langsauti').innerHTML =`${english.sauti}`;
            document.querySelector('.langpopsound').innerHTML =`${english.sautiyapop}`;
            document.querySelector('.langsimamasound').innerHTML =`${english.sautiyakusimama}`;
            document.querySelector('.langoversound').innerHTML =`${english.sautiyakwisha}`;
            document.querySelector('.langdesign').innerHTML =`${english.design}`;
            // document.querySelector('.langsauti').innerHTML =`${english.}`;
            document.querySelector('.langplayground').innerHTML =`${english.pakuchezea}`;
            document.querySelector('.langnyoka').innerHTML =`${english.nyoka}`;
            document.querySelector('.langchakula').innerHTML =`${english.chakula}`;
            document.querySelector('.langlugha').innerHTML =`${english.lugha}`;
            document.querySelector('.langreset').innerHTML =`${english.reset}`;
            document.querySelector('.langsave').innerHTML =`${english.save}`;
           
        }
        }
function changecolor(){
   let playground =  document.querySelector('.playground').value
       nyokacolor = document.querySelector('.nyokacolor').value
   let chakulacolor = document.querySelector('.chakulacolor').value

    document.querySelector('.display').style.backgroundColor=`${playground}`;
    document.querySelector('.chakula').style.backgroundColor =`${chakulacolor}`;
    document.querySelector('.nyoka').style.backgroundColor=`${nyokacolor}`;
    // if(nyoka1 == true ){
    // document.querySelector('.nyoka1').style.backgroundColor=`${nyokacolor}`;
    // }
   
    
}
function sauti(){
        pop =document.querySelector('.popsound').value;
        pop = pop/10;
        eat.volume = pop;
        simamasound =document.querySelector('.simamasound').value;
        simamasound = simamasound/10;
        backmusic.volume = simamasound

        kwishasound =document.querySelector('.kwishasound').value;
        kwishasound= kwishasound/10;
        kwisha.volume = kwishasound;
     
     }
    // setting done


function bite(wap1 , wap2){
let pos1 = wap1;
let pos2 = wap2
inayofutwaNyoka.forEach(t => {
   if(pos1 == t[0] && pos2 == t[1]){
    backmusic.pause()
    clearInterval(ss) 
    document.querySelector('.gamekwisha').style.visibility ="visible";
    kwisha.play();
    
    addEventListener("keyup",controlKeypress,true);
      }  
      

})
       }

function sam(){
d = window.innerHeight-(window.innerHeight*0.1); 
gameHeight = d-30
document.querySelector('.headtwo').style.height = `${d}px`;
document.querySelector('.speed').innerHTML = muda;
displayScreen();
chakula()
}

function displayScreen(){
    disp.style.height = `${gameHeight}px`;
    gameWidth  = disp.clientWidth
    console.log(gameWidth)
    document.querySelector('.page').innerHTML = `${points}`
    
          
   }
// control the input 


function chakula(){ 
    
wid = Math.floor(gameWidth-Math.random() *gameWidth)-10;
hei = Math.floor(gameHeight-Math.random()*gameHeight)-10;

if(hei <= 0){
    hei = 0
}
if(wid <= 0){
    wid = 0
}

document.querySelector('.chakula').style.top=`${hei}px`;
document.querySelector('.chakula').style.left=`${wid}px`;
}

function ongozaNyoka(){
   clearInterval(ss)  
   if(event.key=="ArrowUp"){ backmusic.pause(); bango.style.visibility ="hidden";nendaJuu();} 
  else if(event.key=="ArrowDown"){backmusic.pause(); bango.style.visibility ="hidden";nendaChini();} 
   else if(event.key=="ArrowLeft"){backmusic.pause();bango.style.visibility ="hidden";nendaLeft();}
  else  if(event.key=="ArrowRight"){backmusic.pause();bango.style.visibility ="hidden";nendaRight();}
   else{
    simama()
   }
   
  
}

function nendaChini(){
    inayofutwaNyoka;
    px;
    i=0;
    kichwaChanyoka.style.borderTopLeftRadius="3px";
    kichwaChanyoka.style.borderTopRightRadius="3px";
    kichwaChanyoka.style.borderBottomLeftRadius="0px";
    kichwaChanyoka.style.borderBottomRightRadius="0px";
    ss =  setInterval(() => {        
         kimkia()
    py=py+tembea;
   kichwaChanyoka.style.top=`${py}px`;
    bite(px,py);
    wekaKutembea()
        
    if((py+10) >= (gameHeight)){ py = -10;} // ikitoka njee ya box

    if(py >= hei && (px  >= (wid-9)) && (px <= (wid+9)) ){chakula(); ongezaUrefu()}

   
    }, muda);
}

function nendaJuu(){
    inayofutwaNyoka;
    px;
    i=0;
    kichwaChanyoka.style.borderTopLeftRadius="0px";
    kichwaChanyoka.style.borderTopRightRadius="0px";
    kichwaChanyoka.style.borderBottomLeftRadius="3px";
    kichwaChanyoka.style.borderBottomRightRadius="3px";

    ss = setInterval(() => {
        kimkia()
    py=py-tembea;
    kichwaChanyoka.style.top=`${py}px`;
    bite(px,py);
   wekaKutembea()

    if(py <= -1){ py = (gameHeight+1);} // ikitoka njee ya box

    if((py-10) <= hei && (px) >= (wid-9) && (px <= (wid+9)) ){chakula(); ongezaUrefu()}
   

    }, muda);  
   
}

function nendaLeft(){
    inayofutwaNyoka;
    py;
    i=0;
    kichwaChanyoka.style.borderTopLeftRadius="0px";
    kichwaChanyoka.style.borderTopRightRadius="3px";
    kichwaChanyoka.style.borderBottomLeftRadius="0px";
    kichwaChanyoka.style.borderBottomRightRadius="3px";

    ss = setInterval(() => {     
    kimkia();
    px=px-tembea;
    kichwaChanyoka.style.left=`${px}px`;
    bite(px,py);
    wekaKutembea()

    if(px <= -1){px = (gameWidth+1);} 
    if((px <= wid+10) && ((py+9) >= hei && py <= (hei+9) ) ){
    chakula();ongezaUrefu(); } 
   
     }, muda);  
     
 }

function nendaRight(){
    inayofutwaNyoka;
    py;
    i=0;
    kichwaChanyoka.style.borderTopLeftRadius="3px";
    kichwaChanyoka.style.borderTopRightRadius="0px";
    kichwaChanyoka.style.borderBottomLeftRadius="3px";
    kichwaChanyoka.style.borderBottomRightRadius="0px";
    
    ss = setInterval(() => {
    kimkia()
    px=px+tembea;
    kichwaChanyoka.style.left=`${px}px`;

    bite(px,py);
    wekaKutembea()
    
    if(px+10 >= gameWidth){px = -10;}

    if((px+7) >= wid && ((py+9) >= hei && py <= (hei+9) ))
    {chakula();ongezaUrefu();}
     
     }, muda);  
    
 }

 ///

 function ongezaUrefu(){
    eat.play();
    vipandeVyanyoka =  vipandeVyanyoka + 1;
    points = Number(points) + 100
    let mkia = document.createElement("div")
    mkia.className='nyoka1';
    document.querySelector('.snake').appendChild(mkia);
    mkia.style=`background-color:${nyokacolor}`;
    changecolor()
    document.querySelector('.page').innerHTML = `${points}`
    kimkia()
    hatua()
    
 }

 function kimkia(){

    nyokaWengine = document.querySelectorAll('.nyoka1');
    if(inayofutwaNyoka.length == 0){

    }
    else{
        nyokaWengine.forEach(g => {
            g.style.left =`${inayofutwaNyoka[i][0]}px`
            g.style.top =`${inayofutwaNyoka[i][1]}px`  
            i++; 
        
            if(i>=nyokaWengine.length){
                i=0;
            }
           
        });
    }
    
 }
 
 function wekaKutembea(){

    if(vipandeVyanyoka >= 1){
        inayofutwaNyoka.unshift([px,py])
         
        if(inayofutwaNyoka.length > (vipandeVyanyoka+1)){
            inayofutwaNyoka.pop([vipandeVyanyoka])
        }
           
    }
  
    
 }

//simama 
function simama(){
    bango.style.visibility = " visible";
    backmusic.play(); 
    backmusic.volume = simamasound
    backmusic.loop = true;
    
    ss = setInterval(()=>{
        
        document.querySelector('.nenolachini').style.visibility="visible"
        sw = setTimeout(() => {
            document.querySelector('.nenolachini').style.visibility="hidden"   
        }, 390);
        
        
    },500)
                    
                    //clearTimeout(sw)
                
                
    }

function hatua(){
    muda = muda-2
    document.querySelector('.speed').innerHTML = muda;

    if(muda <= 437){
    document.querySelector('.levelyako').innerHTML = 1+level; 

    if(muda <= 390 ){
    document.querySelector('.levelyako').innerHTML = 2 + level;

    if(muda <= 145 ){
    document.querySelector('.levelyako').innerHTML = 3 + level;  
    if(muda <= 10){
   muda = 437
   level = level + 1;
   document.querySelector('.speed').innerHTML = muda;
    }
        }  

    }
    }
   
}

function reset(){
    value = document.querySelector('.select').value
    document.querySelector('.SETTING').style.visibility ="hidden";
    lunga("swa")

    //changecolor()
    document.querySelector('.display').style.backgroundColor=`#f5f0f0`;
    document.querySelector('.chakula').style.backgroundColor =`#000000`;
    document.querySelector('.nyoka').style.backgroundColor=`#000000`;

     //sauti()
     
        eat.volume = 1;
        backmusic.volume = 1.5
        kwisha.volume = 1;

}