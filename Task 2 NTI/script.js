var movingTitle = document.getElementById('movingTitle');

if (movingTitle) {
  
  movingTitle.style.transition = 'transform 0.8s ease-in-out';
  
  var isMoved = false;

  setInterval(function () {
    if (isMoved) {
      movingTitle.style.transform = 'translateY(0px)'; 
      isMoved = false;
    } else {
      movingTitle.style.transform = 'translateY(-6px)'; 
      isMoved = true;
    }
  }, 800);
}
var calcBtn = document.querySelector('#calcBtn');
var hoverBtn = document.querySelector('#hoverBtn');
var myLink = document.querySelector('#myLink');

var rainFlowersBtn = document.querySelector('#rainFlowersBtn');

var container = document.getElementById('petalContainer');

function makeFlowersRain() {
  if (!container) return;
  container.innerHTML = '';

  var icons = ['🌸', '🌺', '🌹', '🌷'];

  for (var i = 0; i < 35; i++) {
    var petal = document.createElement('div');
    petal.className = 'falling-petal fs-2';

    var randomIndex = Math.floor(Math.random() * icons.length);
    petal.innerHTML = icons[randomIndex];

    petal.style.left = (Math.random() * 100) + 'vw';
    petal.style.animationDuration = (Math.random() * 3 + 2) + 's';
    petal.style.animationDelay = (Math.random() * 2) + 's';

    container.append(petal);
  }
}

if (rainFlowersBtn) {
  rainFlowersBtn.addEventListener('click', makeFlowersRain);
}

var img1 = document.getElementById('featuretteImg1');
var img2 = document.getElementById('featuretteImg2');

function setupHoverZoom(imgElement) {
  if (imgElement) {
   
    imgElement.style.transition = 'transform 0.8s ease-in-out';


    imgElement.addEventListener('mouseenter', function () {
     
      imgElement.style.transform = 'scale(1.15)';
      setTimeout(function () {
        imgElement.style.transform = 'scale(1)';
      }, 2000); 
    });
  }
}

setupHoverZoom(img1);
setupHoverZoom(img2);