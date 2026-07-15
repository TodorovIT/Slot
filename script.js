const symbols = [
    {
        icon:"🍒",
        chance:30,
        rewards:{3:2,4:5,5:10}
    },
    {
        icon:"🍋",
        chance:20,
        rewards:{3:3,4:7,5:15}
    },
    {
        icon:"🍉",
        chance:15,
        rewards:{3:4,4:10,5:25}
    },
    {
        icon:"🍇",
        chance:12,
        rewards:{3:5,4:15,5:40}
    },
    {
        icon:"🔔",
        chance:8,
        rewards:{3:8,4:25,5:80}
    },
    {
        icon:"⭐",
        chance:7,
        rewards:{3:10,4:40,5:150}
    },
    {
        icon:"💎",
        chance:5,
        rewards:{3:20,4:100,5:500}
    },
    {
        icon:"7️⃣",
        chance:3,
        rewards:{3:50,4:250,5:1000}
    }
];



const reels = [
    document.getElementById("reel1"),
    document.getElementById("reel2"),
    document.getElementById("reel3"),
    document.getElementById("reel4"),
    document.getElementById("reel5")
];


const balanceText =
document.getElementById("balance");


const betInput =
document.getElementById("bet");


const spinButton =
document.getElementById("spin");


const resetButton =
document.getElementById("resetBalance");


const message =
document.getElementById("message");



let balance =
Number(localStorage.getItem("slotBalance")) || 1000;


let bet = 10;

let spinning = false;

let finalResult = [];



balanceText.textContent = balance;



function saveBalance(){

    localStorage.setItem(
        "slotBalance",
        balance
    );

}





function checkBalance(){


    if(balance <= 0){

        balance = 0;

        saveBalance();


        balanceText.textContent = balance;


        resetButton.style.display =
        "inline-block";


        spinButton.disabled = true;


    }
    else{


        resetButton.style.display =
        "none";


        spinButton.disabled = false;


    }

}



checkBalance();






resetButton.addEventListener(
"click",
()=>{


    balance = 1000;


    saveBalance();


    balanceText.textContent =
    balance;


    resetButton.style.display =
    "none";


    spinButton.disabled = false;


    message.textContent =
    "🎰 Балансът е възстановен!";


});








function randomSymbol(){


    let random =
    Math.random()*100;


    let total = 0;


    for(let symbol of symbols){


        total += symbol.chance;


        if(random <= total){

            return symbol.icon;

        }

    }


    return symbols[0].icon;

}







function createStrip(strip){


    strip.innerHTML="";


    for(let i=0;i<100;i++){


        let div =
        document.createElement("div");


        div.className="symbol";


        div.textContent =
        randomSymbol();


        strip.appendChild(div);

    }

}





reels.forEach(reel=>{

    createStrip(reel);

});






spinButton.addEventListener(
"click",
spin
);






function spin(){


    if(spinning)
    return;



    bet =
    Number(betInput.value);



    if(bet<=0){

        message.textContent =
        "Въведи залог";

        return;

    }



    if(bet>balance){

        message.textContent =
        "Недостатъчно кредити";

        return;

    }





    spinning=true;


    spinButton.disabled=true;




    balance-=bet;


    saveBalance();


    balanceText.textContent =
    balance;



    checkBalance();



    finalResult=[];


    message.textContent="";




    reels.forEach((reel,index)=>{


        spinReel(
            reel,
            index
        );


    });


}








function spinReel(reel,index){


    let stopIndex =
    Math.floor(Math.random()*50)+30;



    let position =
    stopIndex*100;



    let duration =
    2500 + index*500;




    reel.style.transition="none";


    reel.style.transform=
    "translateY(0px)";




    setTimeout(()=>{


        reel.style.transition =
        `transform ${duration}ms cubic-bezier(.15,.8,.25,1)`;


        reel.style.transform =
        `translateY(-${position}px)`;


    },50);





    setTimeout(()=>{


        finalResult[index] =
        reel.children[stopIndex+1]
        .textContent;



        if(index === reels.length-1){

            finishSpin();

        }


    },duration+100);



}








function finishSpin(){


    spinning=false;


    checkWin();


}









function checkWin(){


    let count=1;

    let best=1;


    let winningSymbol =
    finalResult[0];



    for(let i=1;i<finalResult.length;i++){


        if(finalResult[i] === finalResult[i-1]){


            count++;


            if(count>best){

                best=count;

                winningSymbol =
                finalResult[i];

            }


        }
        else{

            count=1;

        }


    }







    if(best<3){


        message.textContent =
        "❌ Няма печалба";


        message.style.color="white";


        checkBalance();


        return;

    }







    let data =
    symbols.find(
        s=>s.icon===winningSymbol
    );



    let multiplier =
    data.rewards[best];



    let win =
    bet*multiplier;



    balance+=win;


    saveBalance();


    balanceText.textContent =
    balance;



    checkBalance();




    if(best===5){

        message.textContent =
        "💎 JACKPOT! +" + win;

    }
    else if(best===4){

        message.textContent =
        "🔥 Голяма печалба! +" + win;

    }
    else{

        message.textContent =
        "🎉 Печалба! +" + win;

    }



    message.style.color="gold";


}









// =======================
// ИНФОРМАЦИЯ
// =======================


const infoButton =
document.getElementById("infoButton");


const infoModal =
document.getElementById("infoModal");


const closeInfo =
document.getElementById("closeInfo");



infoButton.onclick = function(){

    infoModal.style.display="flex";

};



closeInfo.onclick=function(){

    infoModal.style.display="none";

};








// =======================
// 18+ ПРОВЕРКА
// =======================


const ageModal =
document.getElementById("ageModal");


const yes18 =
document.getElementById("yes18");


const no18 =
document.getElementById("no18");



window.addEventListener(
"load",
()=>{


    ageModal.style.display="flex";


});





yes18.onclick=function(){

    ageModal.style.display="none";

};




no18.onclick=function(){


    document.body.innerHTML=`

    <h1 style="
    color:white;
    text-align:center;
    margin-top:100px;
    ">
    🔞 Достъпът е забранен.
    </h1>

    `;


};