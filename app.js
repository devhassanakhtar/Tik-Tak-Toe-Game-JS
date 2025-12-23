let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset-btn");
let newGameBtn = document.querySelector('.new-game');
let results= document.querySelector('.result');
let msgs= document.querySelector('.msg');
let games= document.querySelector('.games');

let turn0 = true;
let winingPattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0) {
      box.innerText = "0";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

const checkWinner = () => {
  for (let pattern of winingPattern) {
    let val1 = boxes[pattern[0]].innerText;
    let val2 = boxes[pattern[1]].innerText;
    let val3 = boxes[pattern[2]].innerText;

    if(val1 != '' && val2 !== '' && val3 !== ''){
      if(val1 === val2 && val2 === val3){
        console.log('winner', val1);
        showWinner(val1);
        disableBtn();
      }
    }
  }
};


const showWinner = (winner) => {
  msgs.innerText = `Congratulation the winner is ${winner}`;
  results.classList.remove('hide');
  games.classList.add('hide');
}

const disableBtn = () => {
  for(let box of boxes) {
    box.disabled = true;
  }
}

const enableBtn = () => {
  for(let box of boxes) {
    box.disabled = false;
    box.innerHTML = '';
  }
}

const resetgame = () => {
  turn0 = true;
  boxes.innerText = '';
  enableBtn();
  results.classList.add('hide');
  games.classList.remove('hide');
}

newGameBtn.addEventListener('click', resetgame);
resetBtn.addEventListener('click', resetgame);