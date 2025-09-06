//key press krte hi game start hoga 
// phir btn flash krna chiye plus level 1 display hona chiye 
//phir user btn press krenga joki event listerner ke helpse krenge 
//phir jo v entr hua h usko hhum check krenge agar wo same h jo fash hua to level increse hoga nhi to game over
let gameSeq=[];//
let userSeq=[];//user  =false;//game start hua ya nhi
let level = 0;//level 1 se start hoga
let btns = ["red", "yellow", "blue", "green"];
let h2 = document.querySelector("h2");//h2 tag jisme level display hoga usko select kiya h
let started = false; // <-- Yeh line add karo
document.addEventListener("keypress",function(){//document ke andar agar kch b press hua to start kro game ko
   if(started == false){
            console.log("Game started");
            started=true;//game start ho gya
            levelUp();//level up function call kro
       
    }
});

function btnFlash(btn){
    btn.classList.add("flash");//btn ko flash class add krdo
    setTimeout(function(){//1 sec ke baad flash class remove krdo
        btn.classList.remove("flash");
    },1000);


}
function userbtnFlash(btn){
    btn.classList.add("userflash");//btn ko flash class add krdo
    setTimeout(function(){//1 sec ke baad flash class remove krdo
        btn.classList.remove("userflash");
    },250);
    

}

function levelUp(){
    userSeq = [];//userSeq ko empty krdo
    level++;//level increase
    h2.innerText =`Level ${level}`;//h2 tag me level display hoga
    let randIdx = Math.floor(Math.random()*4);//random index generate hoga 0 se 3 tak
    let randColor = btns[randIdx];//us index se color mil jayega
    let randBtn=document.querySelector(`.${randColor}`);//us color se btn select hoga
    gameSeq.push(randColor); // fix here
    btnFlash(randBtn);//btn ko flash kro
    


}; 
function btnPress(){//user jo button press krega
  let btn = this;//btn ko this se set kiya
  userbtnFlash(btn);// random btn choose
  userColor = btn.getAttribute("id");//userSeq me btn ka id set kiya
  userSeq.push(userColor);
  checkAns(userSeq.length-1);//checkAns function call kiya

}

let allBtns = document.querySelectorAll(".btn");//sabhi btns ko select kiya h
for (btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function checkAns(idx){//checkAns function me index pass kiya
    // console.log("curr level:",level);
    if (userSeq[idx]===gameSeq[idx]){//agar user ka color game ke color se match krta h to
           if (userSeq.length === gameSeq.length){
            console.log("Correct");
            setTimeout(function(){//1 sec ke baad level up function call kro

                userSeq = [];//userSeq ko empty krdo
                levelUp();
            },1000);
                   
           }
        }else{ 
        h2.innerHTML = `Game Over! Your score was <b> ${level} </b> <br> Press any key to restart.`;
        document.querySelector("body").style.backgroundColor="red";//body ka color red krdo
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";//1 sec ke baad body ka color white krdo
        },1000);
        reset();
    }
}

function reset(){//reset function me sabhi variables ko reset kiya
     started =false; // game start nhi hoga
     gameSeq = [];// gameSeq ko empty krdo
     userSeq = [];// userSeq ko empty krdo
     level = 0;// level ko 0 krdo
}

         
