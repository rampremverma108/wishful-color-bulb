const circle = document.getElementById("circle");
const onBtn = document.getElementById("onBtn");
const offBtn = document.getElementById("offBtn");

onBtn.addEventListener("click", function () {
  const color = prompt("Enter a Background Color:");
  circle.style.backgroundColor = color;
});

offBtn.addEventListener("click", function () {
  circle.style.backgroundColor = "white";
});
