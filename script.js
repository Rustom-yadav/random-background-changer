
const darkColorsArr = [
    "#2C3E50",
    "#34495E",
    "#2C2C2C",
    "#6A6A6A",
    "#4A235A",
    "#2F4F4F",
    "#0E4B5A",
    "#36454F",
    "#2C3E50",
    "#800020"
  ];
  
  function getRandomIndex() {
    const randomIndex = 
      Math.floor(Math.random() * darkColorsArr.length);
    return randomIndex;
  }
  
  const bgHexCodeSpanElement = document.querySelector("#bg-hex-code");
  const body = document.querySelector("body");
  
  function changeBackgroundColor() {
    const color = darkColorsArr[getRandomIndex()];
  
    bgHexCodeSpanElement.textContent = color;
    body.style.backgroundColor = color;
  }
  
  const btn = document.querySelector("#btn");
  
  btn.addEventListener("click",
    changeBackgroundColor);

