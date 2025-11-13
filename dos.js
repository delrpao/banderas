const preguntas = [
  {pais:"Noruega", opciones:["Noruega","Suecia","Dinamarca","Islandia"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/d/d9/Flag_of_Norway.svg"},
  {pais:"Grecia", opciones:["Grecia","Finlandia","Argentina","Uruguay"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_Greece.svg"},
  {pais:"Turquía", opciones:["Turquía","Túnez","Argelia","Pakistán"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/b/b4/Flag_of_Turkey.svg"},
  {pais:"Egipto", opciones:["Egipto","Jordania","Irak","Yemen"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Egypt.svg"},
  {pais:"Marruecos", opciones:["Marruecos","Argelia","Túnez","Libia"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/2/2c/Flag_of_Morocco.svg"},
  {pais:"Sudáfrica", opciones:["Sudáfrica","Kenia","Nigeria","Zambia"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/a/af/Flag_of_South_Africa.svg"},
  {pais:"Kenia", opciones:["Kenia","Sudáfrica","Tanzania","Etiopía"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/4/49/Flag_of_Kenya.svg"},
  {pais:"India", opciones:["India","Irlanda","Italia","Bangladesh"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg"},
  {pais:"Pakistán", opciones:["Pakistán","Bangladesh","India","Malasia"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/3/32/Flag_of_Pakistan.svg"},
  {pais:"Bangladesh", opciones:["Bangladesh","Pakistán","India","Nepal"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/f/f9/Flag_of_Bangladesh.svg"},
  {pais:"Nepal", opciones:["Nepal","Bhutan","India","Bangladesh"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/9/9b/Flag_of_Nepal.svg"},
  {pais:"Bhutan", opciones:["Bhutan","Nepal","India","Sri Lanka"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/9/91/Flag_of_Bhutan.svg"},
  {pais:"Sri Lanka", opciones:["Sri Lanka","India","Bangladesh","Maldivas"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/1/11/Flag_of_Sri_Lanka.svg"},
  {pais:"Maldivas", opciones:["Maldivas","Sri Lanka","Seychelles","Comoras"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/0/0f/Flag_of_Maldives.svg"},
  {pais:"Seychelles", opciones:["Seychelles","Comoras","Maldivas","Mauricio"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/f/fc/Flag_of_Seychelles.svg"},
  {pais:"Mauricio", opciones:["Mauricio","Seychelles","Comoras","Madagascar"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/7/77/Flag_of_Mauritius.svg"},
  {pais:"Comoras", opciones:["Comoras","Seychelles","Maldivas","Madagascar"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/9/94/Flag_of_the_Comoros.svg"},
  {pais:"Islandia", opciones:["Islandia","Noruega","Suecia","Finlandia"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/c/ce/Flag_of_Iceland.svg"},
  {pais:"Finlandia", opciones:["Finlandia","Suecia","Estonia","Noruega"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/b/bc/Flag_of_Finland.svg"},
  {pais:"Suecia", opciones:["Suecia","Noruega","Finlandia","Dinamarca"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/4/4c/Flag_of_Sweden.svg"},
  {pais:"Dinamarca", opciones:["Dinamarca","Noruega","Suecia","Islandia"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Denmark.svg"},
  {pais:"Liechtenstein", opciones:["Liechtenstein","Suiza","Austria","Luxemburgo"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/4/47/Flag_of_Liechtenstein.svg"},
  {pais:"Luxemburgo", opciones:["Luxemburgo","Bélgica","Países Bajos","Liechtenstein"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/d/da/Flag_of_Luxembourg.svg"},
  {pais:"San Marino", opciones:["San Marino","Italia","Vaticano","Andorra"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/b/b1/Flag_of_San_Marino.svg"},
  {pais:"Austria", opciones:["Austria","Suiza","Hungría","Indonesia"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_Austria.svg"},
  {pais:"Hungría", opciones:["Hungría","Bulgaria","Italia","Austria"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/c/c1/Flag_of_Hungary.svg"},
  {pais:"Polonia", opciones:["Polonia","Mónaco","Indonesia","Singapur"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/1/12/Flag_of_Poland.svg"},
  {pais:"Mónaco", opciones:["Mónaco","Polonia","Indonesia","Singapur"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/e/ea/Flag_of_Monaco.svg"},
  {pais:"Indonesia", opciones:["Indonesia","Polonia","Mónaco","Singapur"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/9/9f/Flag_of_Indonesia.svg"},
  {pais:"Singapur", opciones:["Singapur","Indonesia","Polonia","Mónaco"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/4/48/Flag_of_Singapore.svg"},
  {pais:"Malasia", opciones:["Malasia","Brunei","Singapur","Indonesia"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/6/66/Flag_of_Malaysia.svg"},
  {pais:"Brunei", opciones:["Brunei","Malasia","Singapur","Indonesia"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Brunei.svg"},
  {pais:"Timor Oriental", opciones:["Timor Oriental","Indonesia","Papúa Nueva Guinea","Malasia"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/2/26/Flag_of_East_Timor.svg"},
  {pais:"Papúa Nueva Guinea", opciones:["Papúa Nueva Guinea","Timor Oriental","Vanuatu","Islas Salomón"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/e/e3/Flag_of_Papua_New_Guinea.svg"},
  {pais:"Vanuatu", opciones:["Vanuatu","Fiji","Islas Salomón","Papua Nueva Guinea"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/6/6f/Flag_of_Vanuatu.svg"},
  {pais:"Fiji", opciones:["Fiji","Vanuatu","Australia","Nueva Zelanda"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Fiji.svg"},
  {pais:"Australia", opciones:["Australia","Nueva Zelanda","Reino Unido","Fiji"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Australia.svg"},
  {pais:"Nueva Zelanda", opciones:["Nueva Zelanda","Australia","Reino Unido","Fiji"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/3/3e/Flag_of_New_Zealand.svg"},
  {pais:"Japón", opciones:["Japón","China","Corea del Sur","Vietnam"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/en/9/9e/Flag_of_Japan.svg"},
  {pais:"China", opciones:["China","Japón","Corea del Norte","Vietnam"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/0/0b/Flag_of_China.svg"},
  {pais:"Corea del Sur", opciones:["Corea del Sur","Corea del Norte","Japón","China"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/0/09/Flag_of_South_Korea.svg"},
  {pais:"Corea del Norte", opciones:["Corea del Norte","Corea del Sur","Japón","China"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/0/0f/Flag_of_North_Korea.svg"},
  {pais:"Argentina", opciones:["Argentina","Chile","Uruguay","Paraguay"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_Argentina.svg"},
  {pais:"Chile", opciones:["Chile","Argentina","Cuba","Perú"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/7/78/Flag_of_Chile.svg"},
  {pais:"Perú", opciones:["Perú","Ecuador","Bolivia","Chile"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/c/cf/Flag_of_Peru.svg"},
  {pais:"Brasil", opciones:["Brasil","Argentina","Colombia","Perú"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/0/05/Flag_of_Brazil.svg"},
  {pais:"México", opciones:["México","España","Italia","Argentina"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/f/fc/Flag_of_Mexico.svg"},
  {pais:"Estados Unidos", opciones:["Estados Unidos","Liberia","Francia","Chile"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg"},
  {pais:"Canadá", opciones:["Canadá","Suiza","Dinamarca","Japón"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/commons/d/d9/Flag_of_Canada.svg"},
  {pais:"España", opciones:["España","Portugal","Francia","Italia"], correcta:0, bandera:"https://upload.wikimedia.org/wikipedia/en/9/9a/Flag_of_Spain.svg"},
];

// Estado de juego
let indice = 0;
let puntos1 = 0;
let puntos2 = 0;
let vidas1 = 3;
let vidas2 = 3;
let tiempo = 10;
let record = localStorage.getItem("recordDos") || 0;
let timer;

const info = document.getElementById("info");
const banderaImg = document.getElementById("bandera");
const opciones1Div = document.getElementById("opciones1");
const opciones2Div = document.getElementById("opciones2");
const puntos1Div = document.getElementById("puntos1");
const puntos2Div = document.getElementById("puntos2");
const vidas1Div = document.getElementById("vidas1");
const vidas2Div = document.getElementById("vidas2");

function mezclarOpciones(pregunta){
  let opciones = pregunta.opciones.slice();
  for (let i = opciones.length -1; i>0; i--){
    const j = Math.floor(Math.random()*(i+1));
    [opciones[i], opciones[j]] = [opciones[j], opciones[i]];
  }
  return opciones;
}

function mostrarPregunta(){
  clearInterval(timer);
  const actual = preguntas[indice];
  banderaImg.src = actual.bandera;

  const opciones1 = mezclarOpciones(actual);
  const opciones2 = mezclarOpciones(actual);

  opciones1Div.innerHTML = "";
  opciones2Div.innerHTML = "";

  opciones1.forEach((op,i)=>{
    const btn = document.createElement("button");
    btn.textContent = op;
    btn.onclick = ()=> responder(1,op,actual);
    opciones1Div.appendChild(btn);
  });

  opciones2.forEach((op,i)=>{
    const btn = document.createElement("button");
    btn.textContent = op;
    btn.onclick = ()=> responder(2,op,actual);
    opciones2Div.appendChild(btn);
  });

  actualizarInfo();
}

function actualizarInfo(){
  puntos1Div.textContent = `Jugador 1: ${puntos1}`;
  puntos2Div.textContent = `Jugador 2: ${puntos2}`;
  vidas1Div.textContent = "❤".repeat(vidas1);
  vidas2Div.textContent = "❤".repeat(vidas2);
  info.textContent = `Nivel: ${indice+1} | Récord: ${record} | Tiempo: ${tiempo}s`;
}

function responder(jugador, opcion, actual){
  const correcto = actual.opciones[actual.correcta];
  let botonesDiv = jugador===1?opciones1Div:opciones2Div;
  let puntos = jugador===1?puntos1:puntos2;
  let vidas = jugador===1?vidas1:vidas2;

  if(opcion===correcto){
    botonesDiv.querySelectorAll("button").forEach(b=>{if(b.textContent===opcion)b.classList.add("correcta")});
    if(jugador===1)puntos1++; else puntos2++;
  } else {
    botonesDiv.querySelectorAll("button").forEach(b=>{if(b.textContent===opcion)b.classList.add("incorrecta")});
    botonesDiv.querySelectorAll("button").forEach(b=>{if(b.textContent===correcto)b.classList.add("correcta")});
    if(jugador===1) vidas1--; else vidas2--;
  }

  actualizarInfo();

  setTimeout(()=>{
    if(vidas1<=0 || vidas2<=0){
      alert(`Juego terminado! Puntos: Jugador1 ${puntos1}, Jugador2 ${puntos2}`);
      indice=0; puntos1=0; puntos2=0; vidas1=3; vidas2=3;
      mostrarPregunta();
    } else {
      indice++;
      if(indice<preguntas.length){
        mostrarPregunta();
      } else {
        alert(`Fin de las preguntas! Puntos: Jugador1 ${puntos1}, Jugador2 ${puntos2}`);
        indice=0; puntos1=0; puntos2=0; vidas1=3; vidas2=3;
        mostrarPregunta();
      }
    }
  },1000);
}

mostrarPregunta();
