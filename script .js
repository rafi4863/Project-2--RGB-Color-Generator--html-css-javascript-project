
const generateRGBcolor = () => {

 const r = Math.floor(Math.random() * 255);
 const g = Math.floor(Math.random() * 255);
 const b = Math.floor(Math.random() * 255);
   
  return `rgb(${r}, ${g}, ${b})`;
}


const shiftColor = () => {
   const color =  generateRGBcolor();

  const colorbox =  document.getElementById('colorbox');
  const RGBColorCodeText = document.getElementById('RGBColorCodeText');

  colorbox.style.backgroundColor = color;

    RGBColorCodeText.innerText = color;
}

const copyColorcode = () => {
   const RGBColorCodeText = document.getElementById('RGBColorCodeText');
   const inputTag = document.createElement('input');
   document.body.appendChild(inputTag);

   inputTag.value = RGBColorCodeText.innerText;
   inputTag.select();
   document.execCommand('copy');

   document.body.removeChild(inputTag);
   alert('color code copy to clipboard');
}

document.getElementById('CC-Copy-btn').addEventListener('click', () => {
    copyColorcode();
});

function generateNewColor(){
    shiftColor();
}


