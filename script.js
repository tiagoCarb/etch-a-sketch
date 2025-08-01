const container = document.getElementById("container");

let size = 16;

function removeAllSquares() {
   document.querySelectorAll(".square").forEach(element => {
      element.remove();
   })
}

function changeGrid (size) {
   for (let i = 0; i < size * size; i++) {
   let square = document.createElement("div");
   let squareSize = 500/size;
   square.style.height = `${squareSize}px`;
   square.style.width = `${squareSize}px`;
   square.className = "square";
   container.appendChild(square);
 }
}

const DEFAULT_SIZE = changeGrid(size)
const hoverDefault = hover();

function squareSize() {
   let sign = prompt("Enter the number of squares per side");


   if (+sign > 100) {
      alert ("Maximum number of 100 squares per side exceeded, please input a valid number");
      sign = 16;
   } if (!Number(+sign)) {
      alert ("Please put a valid number");
      sign = 16;
   }
      size = +sign;
      removeAllSquares();
      changeGrid(size);
      hover();
}

const sizeBtn = document.querySelector(".sizeBtn")
sizeBtn.addEventListener("click", squareSize)

function hover() {
   const square = document.querySelectorAll(".square")
   square.forEach(function(square) {
   square.addEventListener("mouseover", () => square.style.backgroundColor = 'black')
 })
}