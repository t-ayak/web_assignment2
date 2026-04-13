function play(myNum) {
    const myText = document.getElementById("my-hand");
    const pcText = document.getElementById("pc-hand");
    const result = document.getElementById("result");

    const hands = ["✊", "✌️", "✋"];
    
    // Show hands
    myText.innerText = hands[myNum];

    const pcNum = Math.floor(Math.random() * 3);
    pcText.innerText = hands[pcNum];

    // Check result
    if (myNum === pcNum) {
        result.innerText = "DRAW";
        result.style.color = "#444";
    } 
    else if (
        (myNum === 0 && pcNum === 1) || 
        (myNum === 1 && pcNum === 2) || 
        (myNum === 2 && pcNum === 0)
    ) {
        result.innerText = "YOU WIN! ✨";
        result.style.color = "#ff69b4";
    } 
    else {
        result.innerText = "YOU LOSE (T_T)";
        result.style.color = "#4682b4";
    }
}