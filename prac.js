let userScore=0;
let compScore=0;
const choices=document.querySelector(".choice")
const msg=document.querySelector("#msg")
const userScoreUpdt=document.querySelector("#userScore")
const compScoreUpdt=document.querySelector("#compScore")

   
choices.foreach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id")
        console.log("button was clicked",userChoice)
    })
})