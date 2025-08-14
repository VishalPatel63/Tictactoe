const boxes  = document.querySelectorAll(".box"); 
const gameInfo = document.querySelector(".game-info");
const newGameBtn = document.querySelector(".btn");


let currentPlayer;
let gameGrid;

const winningPosition = [
    // row
    [0,1,2],
    [3,4,5],
    [6,7,8],
    // col
    [0,3,6],
    [1,4,7],
    [2,5,8],
    // diagonal
    [0,4,8],
    [2,4,6]
];


//  let's create a function to initialize the game

function initGame(){
    currentPlayer = "X";
    gameGrid = ["","","","","","","","",""];

    // UI pr empty bhi karna padega boxes ko
    boxes.forEach((box,index)=>{
        box.innerText = "";
        boxes[index].style.pointerEvents = "all"; 
        // one more things missing, initialize box with css properties again
        // boxes[index].classList.remove("win");    // isase bhi ho sakata hai

        box.classList = `box box${index+1}`
    });
    newGameBtn.classList.remove("active");
    gameInfo.innerText = `Current player - ${currentPlayer}`;
    newGameBtn.innerText = 'New Game';
}

initGame();

function swapTurn(){
   if(currentPlayer === "X"){
    currentPlayer = "O";
   }
   else{
    currentPlayer = "X";
   }

//    UI Update

    gameInfo.innerText = `Current player - ${currentPlayer}`;
}


function checkGameOver(){
   
    let answer = "";
     winningPosition.forEach((position)=>{
        // 
        // all 3 boxes should be non-empty and exactly same in value
        if((gameGrid[position[0]] !== "" || gameGrid[position[1]] !== "" || gameGrid[position[2]] !== "")
            && (gameGrid[position[0]] === gameGrid[position[1]]) && ( gameGrid[position[1]] === gameGrid[position[2]])){
          

                // check if winner is x
                if(gameGrid[position[0]] === "X"){
                    answer = "X";
                }
                else{
                    answer = "O";
                }

                //  disable pointer events
                boxes.forEach((box)=>{
                    box.style.pointerEvents = "none";
                })

                // now we  know X/O is winner
                boxes[position[0]].classList.add("win");
                boxes[position[1]].classList.add("win");
                boxes[position[2]].classList.add("win");
              
        }

     });


    //    it means we have a winner
     if(answer !== ""){
        gameInfo.innerText = `Winner player - ${answer}`;
        newGameBtn.classList.add("active");
        return;
     }


    // check  when there is no winner(game is tie)
    
    let fillCount = 0;
    gameGrid.forEach((box)=>{
        if(box !== ""){
            fillCount++;
        }
    });

//    board if filled game is tie
if(fillCount === 9){
    gameInfo.innerText = "Game Tie !"
    newGameBtn.classList.add("active");
}

}
function handleClick(index){
    if(gameGrid[index] === ""){
        boxes[index].innerHTML =  currentPlayer;    // this line change ui
        gameGrid[index] = currentPlayer;   // but this line change the gameGrid -> gameGrid = ["","","","","","","","",""];

        boxes[index].style.pointerEvents = "none";    // jisame value dal denge uspar pointer event nhi banega

        // swap turn
        swapTurn();

        // check koi jeet to nhi gaya
        checkGameOver();
    }
}

boxes.forEach((box,index)=>{
    box.addEventListener("click",()=>{
        handleClick(index);
    })
})


newGameBtn.addEventListener("click",initGame);

