let boxes = document.querySelectorAll('.Box')
let Reset = document.querySelector('.Reset')
let playeOne = true; //O
let nextGameStarter = true;

const winningArry = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

boxes.forEach((box)=>{
    box.addEventListener('click',()=>{
        if (playeOne){
            box.innerHTML = "O"
            playeOne = false;
        } else {
            box.innerHTML = "X"
            playeOne = true;
        }
        box.disabled = true;
        WinnerCheck()
        PlayeTwoColor()
        let boxDisable = ()=>{
            box.disabled = true;
        }
    })
})

const PlayeTwoColor = ()=>{
    boxes.forEach((box)=>{
        if(!playeOne){
            box.style.backgroundColor = "#06b6d4";
            box.style.color = "#020617";
            box.style.boxShadow = "0 0 15px rgba(34, 211, 238, 0.4)";
        } else {
            box.style.backgroundColor = "#8b5cf6";
            box.style.color = "#0b1120";
            box.style.boxShadow = "0 0 15px rgba(139, 92, 246, 0.35)";
        }
    })
}



function WinnerCheck () {
    for (let Pattern of winningArry) {
        let posValue1 = boxes[Pattern[0]].innerText
        let posValue2 = boxes[Pattern[1]].innerText
        let posValue3 = boxes[Pattern[2]].innerText
        
        
        if (posValue1 != "" && posValue2 != "" && posValue3 != "") {
            if (posValue1 === posValue2 && posValue2 === posValue3) {
                if(posValue1 === "X"){
                    nextGameStarter  = false;
                }else {
                    nextGameStarter  = true;
                    }
                let winner = document.querySelector('.hide')
                winner.classList.remove('hide')
                winner.innerHTML = `
                <figure class="Winner-Text">
                <h1>Winner Is ${posValue1}</h1>
                <p>Congratulations! You’ve officially claimed the crown in this battle of wits. Whether it was a tactical masterpiece or a perfectly placed trap, you outmaneuvered the competition.</p>
                </figure>
                <button class="Reset">New Game</button>
                `
                let NewGame = document.querySelectorAll('.Reset')
            }
        }
    }
}


const handleReset = () => {
    let winner = document.querySelector('.Winner');
    playeOne = nextGameStarter;
    winner.classList.add('hide');
    boxes.forEach((box) => {
        box.innerHTML = "";
        box.disabled = false;
    });
    PlayeTwoColor();
};

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('Reset')) {
        handleReset();
    }
});
