function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}


const colorButton = document.querySelector('.change-color');
console.log(colorButton)

const colorSpan = document.querySelector('.color')
console.log(colorSpan)

colorButton.addEventListener("click", () => {
  const color = getRandomHexColor();
  document.body.style.backgroundColor = color;
  colorSpan.textContent = color;
})
