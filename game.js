

var gamePattern = [];
var userClickedPattern = [];

var level = 0;
var hasStarted = false;


var buttonColors = ["red", "blue", "green", "yellow"];


function nextSequence(){
    $("h1").text("Level " + level);
    level++;
    var randomNumber = Math.floor(Math.random()*4);
    var chosenColor = buttonColors[randomNumber];
    gamePattern.push(chosenColor);
    $("." + chosenColor).fadeOut(50).fadeIn(50);
    playSound(buttonColors[randomNumber]);
}

$(".btn").on("click", handler);
function handler(){
    var userChosenColor = this.id;
    userClickedPattern.push(userChosenColor);
    playSound(userChosenColor);
    animatePress(userChosenColor);
    console.log(userClickedPattern);
    checkAnswer(userClickedPattern.length-1);
}

function playSound(name){
        var audio = new Audio("./sounds/" + name + ".mp3");
        audio.play();
}

function animatePress(currentColor){
    $("." + currentColor).addClass("pressed");
    setTimeout(function() {
      $("." + currentColor).removeClass("pressed");
    }, 100);
}


$(document).on("keydown",function (){
    if (hasStarted === true){
        return
    }
    hasStarted = true;
    nextSequence();
});

function checkAnswer(currentLevel){
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
      if (userClickedPattern.length === gamePattern.length){
        setTimeout(function () {
          nextSequence();
        }, 1000);
        userClickedPattern = [];
      }
    } else {
        var wrong = new Audio("sounds/wrong.mp3");
        wrong.play();
        $("body").addClass("game-over")
        setTimeout(function() {
            $("body").removeClass("game-over");
        }, 200);
        console.log("wrong");
        $("h1").text("Game over, Press any key to Restart")
        startOver();
    }
}

function startOver(){
    hasStarted = false;
    level = 0;
    userClickedPattern = [];
    gamePattern = [];
}