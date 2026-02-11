// FECHA: 31 AGOSTO 2023
const startDate = new Date(2023,7,31,0,0,0);

// CONTADOR
const d = document.getElementById("days");
const h = document.getElementById("hours");
const m = document.getElementById("minutes");
const s = document.getElementById("seconds");

function update(){

  const now = new Date();
  let diff = now - startDate;

  const sec = Math.floor(diff/1000);

  const days = Math.floor(sec/86400);
  const hours = Math.floor(sec%86400/3600);
  const minutes = Math.floor(sec%3600/60);
  const seconds = sec%60;

  d.textContent = days;
  h.textContent = String(hours).padStart(2,"0");
  m.textContent = String(minutes).padStart(2,"0");
  s.textContent = String(seconds).padStart(2,"0");
}

setInterval(update,1000);
update();


// CORAZONES
const canopy = document.getElementById("canopy");
const falling = document.getElementById("falling");

function inHeart(x, y){
  // Fórmula clásica de corazón
  return Math.pow(x*x + y*y - 1, 3) - x*x*y*y*y <= 0;
}



// Construcción gradual
function build(){
  canopy.innerHTML = "";

  const w = canopy.clientWidth;
  const h = canopy.clientHeight;

  const total = 900;      // ✅ más puntos = se ve más lleno
  let placed = 0;

  // t va avanzando para que se "dibuje" en orden (no random)
  let t = 0;
  const tEnd = Math.PI * 2;
  const step = 0.015;     // velocidad del trazo

  const timer = setInterval(() => {

    // cuántos "pétalos" por frame (sube/baja)
    for(let k=0; k<10; k++){

      // corazón paramétrico
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);

      // Normalizar a 0..1
      const nx = (x + 16) / 32;
      const ny = (14 - y) / 28;  // invertido para que la punta quede abajo

      const px = nx * w;
      const py = ny * h;

      const heart = document.createElement("div");
      heart.className = "heart";

      const size = 7 + Math.random()*6;
      heart.style.width = size+"px";
      heart.style.height = size+"px";

      heart.style.left = px+"px";
      heart.style.top = py+"px";

      heart.style.transform = "translate(-50%,-50%) rotate(45deg)";

      // tonos
      const r = Math.random();
      const c1 = r < 0.5 ? "#ffb6c8" : "#ff7a92";
      const c2 = r < 0.5 ? "#ff5b74" : "#e3192c";
      heart.style.background = `radial-gradient(circle at 30% 30%, ${c1}, ${c2})`;

      // efecto "aparece" suave
      heart.style.opacity = "0";
      heart.style.transition = "opacity 220ms ease, transform 220ms ease";
      requestAnimationFrame(() => {
        heart.style.opacity = "1";
      });

      canopy.appendChild(heart);

      placed++;
      if(placed >= total){
        clearInterval(timer);
        break;
      }

      t += step;
      if(t > tEnd) t = 0; // vuelve a recorrer si aún falta rellenar
    }

  }, 40);
}




// Espera al crecimiento

//setTimeout(build, 2600);
setTimeout(build,400);




// Caída
function petal(){

  const p = document.createElement("div");
  p.className="petal";

  p.style.left = 55+Math.random()*40+"%";
  p.style.top = "-30px";

  const dur = 3+Math.random()*3;

  p.style.animationDuration = dur+"s";

  falling.appendChild(p);

  setTimeout(()=>p.remove(),dur*1000);
}

setTimeout(()=>{
  setInterval(petal,220);
},3000);
