let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice")
const msg=document.querySelector("#msg")
const userScoreUpdate=document.querySelector("#userScore")
const compScoreUpdate=document.querySelector("#compScore")

const genCompChoice=()=>{
    const option=["rock","paper","scessiors"]
    const randIdx=Math.floor(Math.random()*3)
    return option[randIdx]
}
drawGame=()=>{
    console.log("Draw Game");
    msg.innerText="Game Draw Play Again"
     msg.style.backgroundColor="yellow"
}
const showWinner=(userWin)=>{
    if(userWin)
    {
        userScore++;
        userScoreUpdate.innerText=userScore;
        console.log("You Win")
        msg.innerText="You Win!"
        msg.style.backgroundColor="green"
    }
    else{
        compScore++;
        compScoreUpdate.innerText=compScore;
        console.log("You Lose")
        msg.innerText="You Lose!"
         msg.style.backgroundColor="red"
    }
}

const playGame=(userChoice)=>{
console.log("User Choice",userChoice);
const compChoice=genCompChoice();
console.log("Computer Choice",compChoice);
if(userChoice===compChoice)
{
    drawGame();
}
else
{
   let userWin=true;
    if(userChoice==="rock"){
        //scessiors or paper will be computer choice
      userWin= compChoice==="paper"? false : true;
    } else if(userChoice==="paper"){
        userWin=compChoice=="scessiors"?false:true;
    }else{
        userWin=compChoice=="rock"?false:true;
    }
   showWinner(userWin)
}
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
       const userChoice=choice.getAttribute("id")
        playGame(userChoice);
    })
})