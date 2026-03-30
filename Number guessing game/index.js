const minNum = 1;
const maxNum= 100;
const answer =Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

let attempts=0;
let guess;
let running = true;

while(running){
    guess=window.prompt(`Guess a number between ${minNum}-${maxNum}`)
    guess=Number(guess);
    
    if(isNaN(guess) || guess==""){
        window.alert("Please enter a valid number!")
    }
    else if(guess>maxNum || guess<minNum){
        window.alert("Please enter a valid number!")
    }
    else{
        attempts++;
        {
            if(guess>answer){
                window.alert("your num is too high!")
            }
            else if(guess<answer){
                window.alert("your num is too low!")
            }
            else{
                window.alert(`Congrats!Your guess is correct.you've succeed in ${attempts} attempts`)
                running=false;
            }
        }
    }
}