let choices = document.querySelectorAll(".choices");
let userScore = document.querySelector("#user-score");
let compScore = document.querySelector("#comp-score");
let msg = document.querySelector(".msgp");

let option = ["rock","paper","scissor"];
let user_score = 0;
let comp_score = 0;
let userW = true;



choices.forEach((choice) =>{
    choice.addEventListener("click", ()=>{
        removeBorder(); 
        console.log("choice is clicked");
        let user_choice = choice.getAttribute("id");
        console.log(user_choice);
        let C_choice = comp_choice();
        compBorder(C_choice);
        // let compChoice = document.querySelector("C_choice");

        console.log(C_choice);
        userW = checkWinner(user_choice,C_choice);
        if(userW === true){
            user_score = scoreCal(userW,user_score,comp_score);
            choice.classList.add("Rborder");
        }
        else if(userW === false){
            comp_score = scoreCal(userW,user_score,comp_score);
            choice.classList.add("Wborder");
            
            
        }
        
    });
});

//computer border
const compBorder = (C_choice)=>{
    choices.forEach((choice) =>{
        let choiceId = choice.getAttribute("id");
        if(choiceId === C_choice){
            console.log("both are same");

            let compChoice = document.querySelector(`#${choiceId}`);
            compChoice.classList.add("Rborder"); 


        }

    });
}

const comp_choice = () =>{
    let C_choice = Math.floor(Math.random()*3);
    return option[C_choice];
};
//removing border
const removeBorder = () =>{
    choices.forEach((choice) =>{
        choice.classList.remove("Rborder");
        choice.classList.remove("Wborder");
    });
};
// //channging color of border
// const changeBorder = (userW,user_choice) =>{
//     let box = document.querySelector(user_choice);
//     if(userW === true){

//     }
// };

//increasing score
const scoreCal = (userW,user_score,comp_score) =>{
    if(userW === true){
        user_score++;
        userScore.innerText = user_score;
        return user_score;
    }
    else if(userW === false){
        comp_score++;
        compScore.innerText = comp_score;
        return comp_score;
    }
    else{

    };
};

const checkWinner = (user,comp) =>{
    if(user === comp){
        msg.innerText = "Draw";
        msg.classList.remove("Rmsg");
        msg.classList.remove("Wmsg");
        return userW  = "";
    }
    else{
        if(user === "rock"){
            if(comp === "scissor"){
                msg.innerText = "You Won";
                msg.classList.remove("Wmsg");
                msg.classList.add("Rmsg");
                return userW = true;
                
            }
            else{
                msg.innerText = "You lose";
                msg.classList.remove("Rmsg");
                msg.classList.add("Wmsg");
                return userW = false;
            }
        }
        else if(user === "paper"){
            if(comp === "scissor"){
                msg.innerText = "You lose";
                msg.classList.remove("Rmsg");
                msg.classList.add("Wmsg");
                return userW = false;
            }
            else{
                msg.innerText = "You Won";
                msg.classList.remove("Wmsg");
                msg.classList.add("Rmsg");
                return userW = true;
            }
        }
        else{
            if(comp === "paper"){
                msg.innerText = "You Won";
                msg.classList.remove("Wmsg");
                msg.classList.add("Rmsg");
                return userW = true;
            }
            else{
                msg.innerText = "You lose";
                msg.classList.remove("Rmsg");
                msg.classList.add("Wmsg");
                return userW = false;
            }
        }
    }
};