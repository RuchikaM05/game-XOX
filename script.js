let boxes=document.querySelectorAll('.box');
let resetbtn=document.querySelector('#reset-btn');
const newBtn = document.querySelector("#new-btn");
const btnContainer = document.querySelector(".button-container");

let turnO = true;


const winningConditions = [
    [0, 1, 2],[3, 4, 5],[6, 7, 8],
    [0, 3, 6],[1, 4, 7],[2, 5, 8],
    [0, 4, 8],[2, 4, 6] 
];

const resetGame = () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
    turnO = true;
};


boxes.forEach((box) => {
    box.addEventListener("click",() => {
    console.log("box was clicked");
    if (turnO)  {
        box.innerText = "O";
        turnO = false;
    } else {
        box.innerText = "X";
        turnO = true;
    }
    box.disabled = true;
    checkWinner();
    });
});

const checkWinner = () => {
    for (pattern of winningConditions) {
        console.log(pattern[0],  pattern[1], pattern[2]);
        console.log(
            boxes[pattern[0]].innerText, 
            boxes[pattern[1]].innerText, 
            boxes[pattern[2]].innerText
        );
        let pos1Value = boxes[pattern[0]].innerText;
        let pos2Value = boxes[pattern[1]].innerText;
        let pos3Value = boxes[pattern[2]].innerText;

        if (pos1Value!= "" && pos2Value!="" && pos3Value != "" ) {
            if (pos1Value === pos2Value && pos2Value === pos3Value) {
                alert(`Player ${pos1Value} wins!`);
                boxes.forEach((box) => box.disabled = true);
                return;
            }
        }
    }
};


resetbtn.addEventListener("click", () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  turnO = true;
});

newBtn.addEventListener("click", () => {
  location.reload(); // simple fresh game
});
