const buttonDice = document.getElementById("button")
const changeImage = document.getElementById("dice")

function diceResult() {
    let side = new Uint32Array(1)
    crypto.getRandomValues(side)
    
    let dice = (side[0] % 6) + 1

    changeSide(dice)
}
    
function changeSide(dice) {
    
    if (dice == 1) {
        changeImage.src = "./assets/dice1.png"
    }

    if (dice == 2) {
        changeImage.src = "./assets/dice2.png"
    }

    if (dice == 3) {
        changeImage.src = "./assets/dice3.png"
    }

    if (dice == 4) {
        changeImage.src = "./assets/dice4.png"
    }

    if (dice == 5) {
        changeImage.src = "./assets/dice5.png"
    }

    if (dice == 6) {
        changeImage.src = "./assets/dice6.png"
    }

}
 
buttonDice.addEventListener("click", diceResult)
