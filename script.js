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
   square.addEventListener("mouseover", rainbow)
   let squareSize = 500/size;
   square.style.height = `${squareSize}px`;
   square.style.width = `${squareSize}px`;
   square.className = "square";
   container.appendChild(square);
 }
}

const DEFAULT_SIZE = changeGrid(size)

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
}

const sizeBtn = document.querySelector(".sizeBtn")
sizeBtn.addEventListener("click", squareSize)


function rainbow(e) {
   const r = Math.floor(Math.random() * 256);
   const g = Math.floor(Math.random() * 256);
   const b = Math.floor(Math.random() * 256);
   e.target.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
}