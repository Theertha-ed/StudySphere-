let playerPosition = 1;
let currentAnswer = 0;
let currentDice = 0;

const board =
document.getElementById("board");

for(let i=1;i<=25;i++){

    let cell =
    document.createElement("div");

    cell.className = "cell";

    cell.id = "cell" + i;

    cell.innerText = i;

    board.appendChild(cell);
}

updatePlayer();

function updatePlayer(){

    for(let i=1;i<=25;i++){

        document.getElementById(
            "cell"+i
        ).innerText = i;
    }

    document.getElementById(
        "cell"+playerPosition
    ).innerText = "❄️";
}
function rollDice(){

    let box =
    document.getElementById("diceResult");

    let count = 0;

    let animation =
    setInterval(function(){

        box.innerText =
        Math.floor(Math.random()*6)+1;

        count++;

        if(count === 10){

            clearInterval(animation);

            let dice =
            Math.floor(Math.random()*6)+1;

            box.innerText = dice;

            askQuestion(dice);
        }

    },100);
}
function askQuestion(dice){

    currentDice = dice;

    let num1 =
    Math.floor(Math.random()*10)+1;

    let num2 =
    Math.floor(Math.random()*10)+1;

    currentAnswer =
    num1 * num2;

    document.getElementById(
        "questionText"
    ).innerText =
    `${num1} × ${num2} = ?`;

}
function checkAnswer(){

    let userAnswer =
    document.getElementById(
        "answerInput"
    ).value;

    if(userAnswer == currentAnswer){

        document.getElementById(
            "result"
        ).innerText =
        "✅ Correct!";

        playerPosition += currentDice;

        if(playerPosition > 25){

            playerPosition = 25;
        }

        updatePlayer();

        document.getElementById(
            "position"
        ).innerText =
        playerPosition;

        if(playerPosition === 25){

            document.getElementById(
                "result"
            ).innerText =
            "🏆 YOU WIN! +100 XP";
        }

    }else{

        document.getElementById(
            "result"
        ).innerText =
        "❌ Wrong Answer";
    }

    document.getElementById(
        "answerInput"
    ).value = "";
}