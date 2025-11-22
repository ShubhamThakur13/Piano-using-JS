let b1 = document.querySelector(".bar1");
let b2 = document.querySelector(".bar2");
let b3 = document.querySelector(".bar3");
let b4 = document.querySelector(".bar4");
let b5 = document.querySelector(".bar5");
let b6 = document.querySelector(".bar6");
let b7 = document.querySelector(".bar7");
let b8 = document.querySelector(".bar8");
let b9 = document.querySelector(".bar9");
let b10 = document.querySelector(".bar10");
let b11 = document.querySelector(".bar11");
let b12 = document.querySelector(".bar12");
let b13 = document.querySelector(".bar13");
let aud = new Audio("./Media/A0.mp3");
let aud1 = new Audio("./Media/A1.mp3");
let aud2 = new Audio("./Media/A2.mp3");
let aud3 = new Audio("./Media/A3.mp3");
let aud4 = new Audio("./Media/A4.mp3");
let aud5 = new Audio("./Media/A5.mp3");
let aud6 = new Audio("./Media/A6.mp3");
let aud7 = new Audio("./Media/A7.mp3");
let aud8 = new Audio("./Media/C1.mp3");
let aud9 = new Audio("./Media/C2.mp3");
let aud10 = new Audio("./Media/C3.mp3");
let aud11 = new Audio("./Media/C4.mp3");
let aud12 = new Audio("./Media/C5.mp3");

document.addEventListener("keydown", function (dets) {

let c1 = Math.floor(Math.random()*256);
let c2 = Math.floor(Math.random()*256);
let c3 = Math.floor(Math.random()*256);




  if (dets.code == "KeyH") {
    b1.style.scale = 0.95;
    b1.style.backgroundColor = `rgb(${c1},${c2},${c3})`
    setTimeout(() => {
      b1.style.scale = 1;
      b1.style.backgroundColor = '#333'
    }, 100);
    aud.currentTime = 0;
    aud.play();
  }

  if (dets.code == "KeyG") {
    b2.style.scale = 0.95;
    b2.style.backgroundColor = `rgb(${c1},${c2},${c3})`

    setTimeout(() => {
      b2.style.scale = 1;
            b2.style.backgroundColor = '#333'
    }, 100);

    aud1.currentTime = 0;
    aud1.play();
  }

    if (dets.code == "KeyF") {
    b3.style.scale = 0.95;
    b3.style.backgroundColor = `rgb(${c1},${c2},${c3})`

    setTimeout(() => {
      b3.style.scale = 1;
                  b3.style.backgroundColor = '#fff'
    }, 100);

    aud2.currentTime = 0;
    aud2.play();
  }

  if(dets.code == 'KeyD'){
    b4.style.scale = 0.95;

    setTimeout(() => {
        b4.style.scale = 1;
    }, 100);

    aud3.currentTime = 0;
    aud3.play()
  }

    if(dets.code == 'KeyS'){
    b5.style.scale = 0.95;

    setTimeout(() => {
        b5.style.scale = 1;
    }, 100);

    aud4.currentTime = 0;
    aud4.play()
  }


      if(dets.code == 'KeyA'){
    b6.style.scale = 0.95;

    setTimeout(() => {
        b6.style.scale = 1;
    }, 100);

    aud5.currentTime = 0;
    aud5.play()
  }

        if(dets.code == 'KeyJ'){
    b7.style.scale = 0.95;

    setTimeout(() => {
        b7.style.scale = 1;
    }, 100);

    aud6.currentTime = 0;
    aud6.play()
  }

        if(dets.code == 'KeyK'){
    b8.style.scale = 0.95;

    setTimeout(() => {
        b8.style.scale = 1;
    }, 100);

    aud7.currentTime = 0;
    aud7.play()
  }

          if(dets.code == 'KeyL'){
    b9.style.scale = 0.95;

    setTimeout(() => {
        b9.style.scale = 1;
    }, 100);

    aud8.currentTime = 0;
    aud8.play()
  }


          if(dets.code == 'KeyQ'){
    b10.style.scale = 0.95;

    setTimeout(() => {
        b10.style.scale = 1;
    }, 100);

    aud9.currentTime = 0;
    aud9.play()
  }


          if(dets.code == 'KeyW'){
    b11.style.scale = 0.95;

    setTimeout(() => {
        b11.style.scale = 1;
    }, 100);

    aud10.currentTime = 0;
    aud10.play()
  }


          if(dets.code == 'KeyE'){
    b12.style.scale = 0.95;

    setTimeout(() => {
        b12.style.scale = 1;
    }, 100);

    aud11.currentTime = 0;
    aud11.play()
  }


            if(dets.code == 'KeyR'){
    b13.style.scale = 0.95;

    setTimeout(() => {
        b13.style.scale = 1;
    }, 100);

    aud12.currentTime = 0;
    aud12.play()
  }


});



let main = document.querySelector('main');

document.addEventListener('keydown',function(){

let c1 = Math.floor(Math.random()*256);
let c2 = Math.floor(Math.random()*256);
let c3 = Math.floor(Math.random()*256);

let rom = Math.floor(Math.random()*8);

let x = Math.floor(Math.random()*100);
let y = Math.floor(Math.random()*100);

let ro = Math.floor(Math.random()*361);

let div = document.createElement('div')
div.innerHTML = '<i class="ri-music-fill"></i>'

main.appendChild(div);

div.style.width = '50px'
div.style.height = '50px'
div.style.position = 'absolute'
div.style.zIndex = '0'
div.style.left = x + "%";
div.style.top = y + "%";
div.style.rotate = ro + 'deg'
div.style.backgroundColor =  `rgb(${c1},${c2},${c3})`
div.style.backgroundClip = 'text'
div.style.color = 'transparent'
div.style.scale = rom;


    
})

let img = document.createElement('img');
let body = document.querySelector('body');

body.prepend(img);
img.setAttribute('src',"thor2.png")

img.style.width = '100px';
img.style.position = 'fixed'
img.style.zIndex = '15';

body.addEventListener('mouseover',function(dets){
    img.style.left = dets.x + 'px';
    img.style.top = dets.y + 'px';
    
})