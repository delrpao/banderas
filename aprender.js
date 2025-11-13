const preguntas = [
  {pais:"España", bandera:"https://upload.wikimedia.org/wikipedia/en/9/9a/Flag_of_Spain.svg", opciones:["España","Portugal","Italia","Francia"], correcta:0},
  {pais:"Francia", bandera:"https://upload.wikimedia.org/wikipedia/en/c/c3/Flag_of_France.svg", opciones:["Francia","Italia","Bélgica","Países Bajos"], correcta:0},
  {pais:"Italia", bandera:"https://upload.wikimedia.org/wikipedia/en/0/03/Flag_of_Italy.svg", opciones:["Italia","Francia","Irlanda","México"], correcta:0},
  {pais:"Alemania", bandera:"https://upload.wikimedia.org/wikipedia/en/b/ba/Flag_of_Germany.svg", opciones:["Alemania","Bélgica","Países Bajos","Luxemburgo"], correcta:0},
  {pais:"Bélgica", bandera:"https://upload.wikimedia.org/wikipedia/commons/6/65/Flag_of_Belgium.svg", opciones:["Bélgica","Alemania","Países Bajos","Francia"], correcta:0},
  {pais:"Países Bajos", bandera:"https://upload.wikimedia.org/wikipedia/commons/2/20/Flag_of_the_Netherlands.svg", opciones:["Países Bajos","Luxemburgo","Bélgica","Alemania"], correcta:0},
  {pais:"Portugal", bandera:"https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_Portugal.svg", opciones:["Portugal","España","Italia","Francia"], correcta:0},
  {pais:"Reino Unido", bandera:"https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg", opciones:["Reino Unido","Australia","Nueva Zelanda","Canadá"], correcta:0},
  {pais:"Irlanda", bandera:"https://upload.wikimedia.org/wikipedia/commons/4/45/Flag_of_Ireland.svg", opciones:["Irlanda","Italia","Francia","Côte d’Ivoire"], correcta:0},
  {pais:"Estados Unidos", bandera:"https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg", opciones:["Estados Unidos","Liberia","Francia","Chile"], correcta:0},
  {pais:"Canadá", bandera:"https://upload.wikimedia.org/wikipedia/commons/c/cf/Flag_of_Canada.svg", opciones:["Canadá","Suiza","Dinamarca","Japón"], correcta:0},
  {pais:"Japón", bandera:"https://upload.wikimedia.org/wikipedia/en/9/9e/Flag_of_Japan.svg", opciones:["Japón","China","Corea del Sur","Vietnam"], correcta:0},
  {pais:"China", bandera:"https://upload.wikimedia.org/wikipedia/commons/0/0f/Flag_of_China.svg", opciones:["China","Japón","Corea del Norte","Vietnam"], correcta:0},
  {pais:"Argentina", bandera:"https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_Argentina.svg", opciones:["Argentina","Chile","Uruguay","Paraguay"], correcta:0},
  {pais:"Chile", bandera:"https://upload.wikimedia.org/wikipedia/commons/7/78/Flag_of_Chile.svg", opciones:["Chile","Argentina","Cuba","Perú"], correcta:0},
  {pais:"Perú", bandera:"https://upload.wikimedia.org/wikipedia/commons/c/cf/Flag_of_Peru.svg", opciones:["Perú","Ecuador","Bolivia","Chile"], correcta:0},
  {pais:"Brasil", bandera:"https://upload.wikimedia.org/wikipedia/en/0/05/Flag_of_Brazil.svg", opciones:["Brasil","Argentina","Colombia","Perú"], correcta:0},
  {pais:"México", bandera:"https://upload.wikimedia.org/wikipedia/commons/f/fc/Flag_of_Mexico.svg", opciones:["México","España","Italia","Argentina"], correcta:0},
  {pais:"India", bandera:"https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg", opciones:["India","Irlanda","Italia","Bangladesh"], correcta:0},
  {pais:"Corea del Sur", bandera:"https://upload.wikimedia.org/wikipedia/commons/0/09/Flag_of_South_Korea.svg", opciones:["Corea del Sur","Corea del Norte","Japón","China"], correcta:0},
  {pais:"Corea del Norte", bandera:"https://upload.wikimedia.org/wikipedia/commons/5/51/Flag_of_North_Korea.svg", opciones:["Corea del Norte","Corea del Sur","Japón","China"], correcta:0},
  {pais:"Nigeria", bandera:"https://upload.wikimedia.org/wikipedia/commons/7/79/Flag_of_Nigeria.svg", opciones:["Nigeria","Italia","Irlanda","Pakistán"], correcta:0},
  {pais:"Sudáfrica", bandera:"https://upload.wikimedia.org/wikipedia/commons/a/af/Flag_of_South_Africa.svg", opciones:["Sudáfrica","Kenia","Nigeria","Zambia"], correcta:0},
  {pais:"Egipto", bandera:"https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Egypt.svg", opciones:["Egipto","Jordania","Irak","Yemen"], correcta:0},
  {pais:"Marruecos", bandera:"https://upload.wikimedia.org/wikipedia/commons/2/2c/Flag_of_Morocco.svg", opciones:["Marruecos","Argelia","Túnez","Libia"], correcta:0},
  {pais:"Grecia", bandera:"https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_Greece.svg", opciones:["Grecia","Finlandia","Argentina","Uruguay"], correcta:0},
  {pais:"Noruega", bandera:"https://upload.wikimedia.org/wikipedia/commons/d/d9/Flag_of_Norway.svg", opciones:["Noruega","Suecia","Dinamarca","Islandia"], correcta:0},
  {pais:"Suecia", bandera:"https://upload.wikimedia.org/wikipedia/commons/4/4c/Flag_of_Sweden.svg", opciones:["Suecia","Noruega","Finlandia","Dinamarca"], correcta:0},
  {pais:"Finlandia", bandera:"https://upload.wikimedia.org/wikipedia/commons/b/bc/Flag_of_Finland.svg", opciones:["Finlandia","Suecia","Noruega","Estonia"], correcta:0},
  {pais:"Dinamarca", bandera:"https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Denmark.svg", opciones:["Dinamarca","Noruega","Suecia","Islandia"], correcta:0},
  {pais:"Islandia", bandera:"https://upload.wikimedia.org/wikipedia/commons/c/ce/Flag_of_Iceland.svg", opciones:["Islandia","Noruega","Finlandia","Dinamarca"], correcta:0},
  {pais:"Suiza", bandera:"https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Switzerland.svg", opciones:["Suiza","Austria","Liechtenstein","Alemania"], correcta:0},
  {pais:"Austria", bandera:"https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_Austria.svg", opciones:["Austria","Suiza","Hungría","Indonesia"], correcta:0},
  {pais:"Hungría", bandera:"https://upload.wikimedia.org/wikipedia/commons/c/c1/Flag_of_Hungary.svg", opciones:["Hungría","Bulgaria","Italia","Austria"], correcta:0},
  {pais:"Polonia", bandera:"https://upload.wikimedia.org/wikipedia/commons/1/12/Flag_of_Poland.svg", opciones:["Polonia","Mónaco","Indonesia","Singapur"], correcta:0},
  {pais:"Mónaco", bandera:"https://upload.wikimedia.org/wikipedia/commons/e/ea/Flag_of_Monaco.svg", opciones:["Mónaco","Polonia","Indonesia","Singapur"], correcta:0},
  {pais:"Indonesia", bandera:"https://upload.wikimedia.org/wikipedia/commons/9/9f/Flag_of_Indonesia.svg", opciones:["Indonesia","Polonia","Mónaco","Singapur"], correcta:0},
  {pais:"Singapur", bandera:"https://upload.wikimedia.org/wikipedia/commons/4/48/Flag_of_Singapore.svg", opciones:["Singapur","Indonesia","Polonia","Mónaco"], correcta:0},
  {pais:"Malasia", bandera:"https://upload.wikimedia.org/wikipedia/commons/6/66/Flag_of_Malaysia.svg", opciones:["Malasia","Brunei","Singapur","Indonesia"], correcta:0},
  {pais:"Luxemburgo", bandera:"https://upload.wikimedia.org/wikipedia/commons/d/da/Flag_of_Luxembourg.svg", opciones:["Luxemburgo","Bélgica","Países Bajos","Liechtenstein"], correcta:0},
  {pais:"Liechtenstein", bandera:"https://upload.wikimedia.org/wikipedia/commons/2/2e/Flag_of_Liechtenstein.svg", opciones:["Liechtenstein","Suiza","Austria","Luxemburgo"], correcta:0},
  {pais:"San Marino", bandera:"https://upload.wikimedia.org/wikipedia/commons/b/b1/Flag_of_San_Marino.svg", opciones:["San Marino","Italia","Vaticano","Andorra"], correcta:0},
  {pais:"Australia", bandera:"https://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Australia.svg", opciones:["Australia","Nueva Zelanda","Reino Unido","Fiji"], correcta:0},
  {pais:"Nueva Zelanda", bandera:"https://upload.wikimedia.org/wikipedia/commons/3/3e/Flag_of_New_Zealand.svg", opciones:["Nueva Zelanda","Australia","Reino Unido","Fiji"], correcta:0},
  {pais:"Canadá", bandera:"https://upload.wikimedia.org/wikipedia/commons/c/cf/Flag_of_Canada.svg", opciones:["Canadá","Suiza","Dinamarca","Japón"], correcta:0},
  {pais:"Japón", bandera:"https://upload.wikimedia.org/wikipedia/en/9/9e/Flag_of_Japan.svg", opciones:["Japón","China","Corea del Sur","Vietnam"], correcta:0},
  {pais:"China", bandera:"https://upload.wikimedia.org/wikipedia/commons/0/0f/Flag_of_China.svg", opciones:["China","Japón","Corea del Norte","Vietnam"], correcta:0},
  {pais:"Estados Unidos", bandera:"https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg", opciones:["Estados Unidos","Liberia","Francia","Chile"], correcta:0},
  {pais:"Argentina", bandera:"https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_Argentina.svg", opciones:["Argentina","Chile","Uruguay","Paraguay"], correcta:0},
  {pais:"Brasil", bandera:"https://upload.wikimedia.org/wikipedia/en/0/05/Flag_of_Brazil.svg", opciones:["Brasil","Argentina","Colombia","Perú"], correcta:0},
];

// Función para barajar array
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

let indice = 0;
let puntos = 0;
let record = localStorage.getItem("recordAprender") || 0;
let tiempo = 5;
let timer;

const info = document.getElementById("info");
const preguntaDiv = document.getElementById("pregunta");
const banderaImg = document.getElementById("bandera");
const opcionesDiv = document.getElementById("opciones");

function mostrarPregunta() {
  clearInterval(timer);
  const actual = preguntas[indice];

  // Barajar opciones y ajustar índice de correcta
  const opcionesOriginales = [...actual.opciones];
  const opcionesBarajadas = shuffleArray([...actual.opciones]);
  const correctaIndex = opcionesBarajadas.indexOf(opcionesOriginales[actual.correcta]);
  actual.correcta = correctaIndex;

  banderaImg.src = actual.bandera;
  opcionesDiv.innerHTML = "";

  opcionesBarajadas.forEach((op, i) => {
    const btn = document.createElement("button");
    btn.textContent = op;
    btn.className = "opcion";
    btn.onclick = () => comprobar(i);
    opcionesDiv.appendChild(btn);
  });

  tiempo = 5;
  info.textContent = `Nivel: ${indice+1} | Puntos: ${puntos} | Récord: ${record} | Tiempo: ${tiempo}`;

  timer = setInterval(() => {
    tiempo--;
    info.textContent = `Nivel: ${indice+1} | Puntos: ${puntos} | Récord: ${record} | Tiempo: ${tiempo}`;
    if(tiempo <= 0){
      clearInterval(timer);
      fallido();
    }
  }, 1000);
}

function comprobar(i) {
  clearInterval(timer);
  const actual = preguntas[indice];
  const botones = opcionesDiv.querySelectorAll("button");
  if(i === actual.correcta){
    botones[i].classList.add("correcta");
    puntos++;
  } else {
    botones[i].classList.add("incorrecta");
    botones[actual.correcta].classList.add("correcta");
  }

  if(puntos > record){
    record = puntos;
    localStorage.setItem("recordAprender", record);
  }

  setTimeout(() => {
    indice++;
    if(indice < preguntas.length){
      mostrarPregunta();
    } else {
      alert(`Juego terminado! Puntos: ${puntos}`);
      indice = 0;
      puntos = 0;
      mostrarPregunta();
    }
  }, 1000);
}

function fallido(){
  const actual = preguntas[indice];
  const botones = opcionesDiv.querySelectorAll("button");
  botones[actual.correcta].classList.add("correcta");
  setTimeout(() => {
    indice++;
    if(indice < preguntas.length){
      mostrarPregunta();
    } else {
      alert(`Tiempo acabado! Puntos: ${puntos}`);
      indice = 0;
      puntos = 0;
      mostrarPregunta();
    }
  }, 1000);
}

mostrarPregunta();
