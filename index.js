let numberOfDrums = document.querySelectorAll("button").length;

for (let i = 0; i < numberOfDrums; i++){
    document.querySelectorAll(".drum")[i].addEventListener("click" , function(){
    
    let innerHtmlOfDrum = this.innerHTML ;

    switch (innerHtmlOfDrum) {
    case "W":
        const myAudio = new Audio('sounds/tom-1.mp3');
        myAudio.play();
        break;
    case "a":
        const myAudio1 = new Audio('sounds/tom-2.mp3');
        myAudio1.play();
        break;
    case "s":
        const myAudio2 = new Audio('sounds/tom-3.mp3');
        myAudio2.play();
        break;
    case "d":
        const myAudio3 = new Audio('sounds/tom-4.mp3');
        myAudio3.play();
        break;
    case "j":
        const myAudio4 = new Audio('sounds/snare.mp3');
        myAudio4.play();
        break;
    case "k":
        const myAudio5 = new Audio('sounds/crash.mp3');
        myAudio5.play();
        break;
    case "l":
        const myAudio6 = new Audio('sounds/kick-bass.mp3');
        myAudio6.play();
        break;
    }
})
}





// const myAudio = new Audio('sounds/tom-1.mp3');
//     myAudio.play();