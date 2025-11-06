//math.floor rounds off to whole number . 
// math random generates 0.546463747 like number , when multiplied by 10 can get the whole number
let random = Math.floor(Math.random()*10)+1;

console.log(random);

function guessCheck() {
  let guessedNumber = document.getElementById("txtGuess").value;

  if (guessedNumber > random) {
    console.log("Guessed too High,Try Lower");

    Swal.fire({
      title: "Guessed too High,Try Lower",
      width: 600,
      padding: "3em",
      color: "#8e1414ff",
      backdrop: `
    rgba(216, 33, 33, 0.4)
    left top
    no-repeat
  `,
    });

  } else if (guessedNumber < random) {
    console.log("Guessed too Low,Try Higher");

    Swal.fire({
      title: "Guessed too Low,Try Higher",
      width: 600,
      padding: "3em",
      color: "#8e1414ff",
      backdrop: `
    rgba(212, 16, 16, 0.4)
    left top
    no-repeat
  `,
    });
    

  } else {
    console.log("Guessed Correct!");

    
    Swal.fire({
      title: "Guessed Correct",
      width: 600,
      padding: "3em",
      color: "#0a7d36ff",
      backdrop: `
    rgba(19, 97, 20, 0.4)
    left top
    no-repeat
  `,
    });
    
  }
}