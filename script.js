const imageid = document.getElementById("imageid");
const appid = document.getElementById("appid");
const options = document.getElementById("optionsid");
const scissors = document.getElementById("scissorsid");
const paper = document.getElementById("paperid");
const rock = document.getElementById("rockid");
const reset = document.getElementById("resettabid");
const resettext = document.getElementById("resulttext");

document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
        imageid.style.transform = "rotate(40deg)";
        setTimeout(() => {
        imageid.style.transform = "rotate(30deg)";
            setTimeout(() => {
            imageid.style.transform = "rotate(40deg)";
                setTimeout(() => {
                imageid.style.transform = "rotate(-80deg)";
                    setTimeout(() => {
                    imageid.style.opacity = "0%";
                        setTimeout(() => {
                        imageid.src = "paper.png";
                        setTimeout(() => {
                        imageid.style.opacity = "100%";
                        imageid.style.transform = "rotate(40deg)";

                            setTimeout(() => {
        imageid.style.transform = "rotate(30deg)";
            setTimeout(() => {
            imageid.style.transform = "rotate(40deg)";
                setTimeout(() => {
                imageid.style.transform = "rotate(-80deg)";
                    setTimeout(() => {
                    imageid.style.opacity = "0%";
                        setTimeout(() => {
                        imageid.src = "scissors.png";
                        options.style.display = "flex";
                        setTimeout(() => {
                        imageid.style.opacity = "100%";
                        imageid.style.transform = "rotate(45deg)";
                            setTimeout(() => {
                                imageid.style.opacity = "0%";
                                setTimeout(() => {
                                imageid.style.transform = "rotate(-80deg)";
                                options.style.opacity = "100%";
                                }, 1300);
                            }, 2000);
                        }, 500);
                        }, 700);
                    }, 300);

                }, 1000);
            }, 1000);

        }, 1400);

                        }, 500);
                        }, 700);
                    }, 300);

                }, 1000);
            }, 1000);

        }, 1400);

    }, 500);

});

const optionsm = ["rock", "paper", "scissors"];
const randomOption = optionsm[Math.floor(Math.random() * optionsm.length)];
function myFunction() {

    imageid.style.opacity = "100%"; 
    if (randomOption == "rock") {
        imageid.src = "rock .png";
        setTimeout(() => {
        imageid.style.transform = "rotate(40deg)";
            setTimeout(() => {
            imageid.style.transform = "rotate(30deg)";
        
            }, 1500);

        }, 1000);
    }else if (randomOption == "paper") {
        imageid.src = "paper.png";
        setTimeout(() => {
        imageid.style.transform = "rotate(40deg)";
            setTimeout(() => {
            imageid.style.transform = "rotate(30deg)";
        
            }, 1500);

        }, 1000);
    }else {
        imageid.src = "scissors.png";
        setTimeout(() => {
        imageid.style.transform = "rotate(40deg)";
            setTimeout(() => {
            imageid.style.transform = "rotate(30deg)";
        
            }, 1500);

        }, 1000);
    }
}


rock.addEventListener("click", ()=>{
    setTimeout(() => {
        options.style.opacity = "0";
        options.style.display = "none";
        setTimeout(() => {
            if(randomOption=="scissors"){
                resettext.textContent = "Rock Beats Scissors!"
                console.log(randomOption);
                document.body.style.backgroundColor = "rgb(22, 167, 46)";
            }else if(randomOption=="paper"){
                resettext.textContent = "Rock doesnt beat paper..."
                console.log(randomOption);
                document.body.style.backgroundColor = "rgba(167, 22, 22, 1)";
            }else{
                resettext.textContent = "Draw."
                document.body.style.backgroundColor = "rgba(207, 207, 207, 1)";
            }
                myFunction();
                setTimeout(() => {
                    reset.style.display = "flex";
                    reset.style.opacity = "100%";
                    resettext.style.opacity = "100%";
                }, 5000);
        }, 1000);
    }, 500);
});
paper.addEventListener("click", ()=>{
    setTimeout(() => {
        options.style.opacity = "0"
        setTimeout(() => {
            if(randomOption=="rock"){
                resettext.textContent = "Paper Beats Rock!"
                console.log(randomOption);
                document.body.style.backgroundColor = "rgb(22, 167, 46)";
            }else if(randomOption=="scissors"){
                resettext.textContent = "Paper does not beat Scissors!"
                console.log(randomOption);
                document.body.style.backgroundColor = "rgba(167, 22, 22, 1)";
            }else{
                resettext.textContent = "Draw."
                document.body.style.backgroundColor = "rgba(207, 207, 207, 1)";
            }
                myFunction();
                setTimeout(() => {
                    reset.style.display = "flex";
                    reset.style.opacity = "100%";
                    resettext.style.opacity = "100%";
                }, 5000);
        }, 1000);
    }, 500);
});
scissors.addEventListener("click", ()=>{
    setTimeout(() => {
        options.style.opacity = "0"
        setTimeout(() => {
            if(randomOption=="paper"){
                resettext.textContent = "Scissors Beats paper!"
                console.log(randomOption);
                document.body.style.backgroundColor = "rgb(22, 167, 46)";
            }else if(randomOption=="rock"){
                resettext.textContent = "Scissors does not beat rock..."
                console.log(randomOption);
                document.body.style.backgroundColor = "rgba(167, 22, 22, 1)";
            }else{
                resettext.textContent = "Draw."
                document.body.style.backgroundColor = "rgba(207, 207, 207, 1)";
            }
                myFunction();
                setTimeout(() => {
                    reset.style.display = "flex";
                    reset.style.opacity = "100%";
                    resettext.style.opacity = "100%";
                }, 5000);
        }, 1000);
    }, 500);
});


/*   setTimeout(() => {
        imageid.style.transform = "rotate(30deg)";
            setTimeout(() => {
            imageid.style.transform = "rotate(40deg)";
                setTimeout(() => {
                imageid.style.transform = "rotate(-80deg)";
                    setTimeout(() => {
                    imageid.style.opacity = "0%";
                        setTimeout(() => {
                        imageid.src = "rock.png";
                        options.style.display = "flex";
                        setTimeout(() => {
                        imageid.style.transform = "rotate(45deg)";

                        }, 500);
                        }, 700);
                    }, 300);

                }, 1000);
            }, 1000);

        }, 1400);

        */