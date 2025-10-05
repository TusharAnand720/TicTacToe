let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".resetBtn");
let msgContainer = document.querySelector(".msgContainer");
let winningeMessage = document.querySelector("#msg");

let turn = "X";

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]

const resetGame = () => {
    turn = "X";
    boxes.forEach(box => { 
        box.innerText = "";
        box.disabled=false;
    });
     msgContainer.classList.add("hiddenContainer")
};

const declareWinner = () => {

    // Disable all remaning boxes fro next move
   boxes.forEach(box => {
        box.disabled=true;
   });
    
   // declare winner
    winningeMessage.innerText = `GAME OVER : WINNER IS ${turn}`;
    msgContainer.classList.remove("hiddenContainer")

}

// function to be called to check if player has won or not
const checkResult = () => {   
    for(let patterns of winPatterns){
        let pos1Val = boxes[patterns[0]].innerText;
        let pos2Val = boxes[patterns[1]].innerText;
        let pos3Val = boxes[patterns[2]].innerText;
        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
            if(pos1Val==pos2Val && pos2Val==pos3Val){
                declareWinner();
            }                 
        }
    }
};

// function to be called when a player play his move
const onClickFunction = (box) =>{
    box.innerText = turn;
    switch (turn) {
        case "X" : {
            box.style.color = "#E6417D";
            checkResult();
            turn = "O";
            break;
        }
        case "O" : {
            box.style.color = "#59F7C5";
            checkResult();
            turn = "X";
            break;
        }
    }
    box.disabled = true ;
};

boxes.forEach((box) => {
    box.addEventListener("click", () => onClickFunction(box));

});

resetBtn.addEventListener("click", () => resetGame())
