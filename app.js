let gameSqc = [];
let userSqc = [];
let btns = ["yellow" ,"red" , "green" , "purple"];
let started = false;
let level = 0;

let h2 = document.querySelector("h2");


document.addEventListener("keypress" , function(){
    if(started == false){
        console.log("The game is start");
        started = true;
        levelUp();
    }
});

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function levelUp(){
    userSqc = [];
    level++;
    h2.innerText =`Level ${level}`;
    let rndIdx = Math.floor(Math.random() * 3);
    let rndColor = btns[rndIdx];
    let rndBtn = document.querySelector(`.${rndColor}`);
    gameSqc.push(rndColor);
    console.log(gameSqc);
    
    btnflash(rndBtn);
}
function  checkAns(idx){
    
    if(userSqc[idx] === gameSqc[idx]){
       if(userSqc.length == gameSqc.length){
        setTimeout(levelUp ,1000);
       }
    }
    else{
        h2.innerHTML = `GAME OVER! Your score was <b>${level} <br> Press any key to start.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
           document.querySelector("body").style.backgroundColor = "white"; 
        },200);
        reset();
    }
}

function  btnPress(){
    btnflash(this);

    userColor = this.getAttribute("id");
    userSqc.push(userColor);
    console.log(userSqc);
    checkAns(userSqc.length - 1);
}


let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click" , btnPress);
}

function reset(){
    started = false;
    gameSqc = [];
    userSqc = [];
    level = 0;

}