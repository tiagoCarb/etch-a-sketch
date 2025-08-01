const container = document.getElementById("container");


for (let i = 0; i<256; i++) {
   let square = document.createElement("div");
   let size = 500/16;
   square.style.height = `${size}px`;
   square.style.width = `${size}px`;
   square.className = "square";
   container.appendChild(square);
}

const square = document.querySelectorAll(".square")

square.forEach(function(square) {
   square.addEventListener("mouseover", () => square.style.backgroundColor = 'black')
})