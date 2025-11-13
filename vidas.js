const paises = [
  {nombre:"España", img:"https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Spain.svg", opciones:["España","Portugal","Francia","Italia"]},
  {nombre:"Italia", img:"https://upload.wikimedia.org/wikipedia/en/0/03/Flag_of_Italy.svg", opciones:["Italia","Francia","Irlanda","México"]},
  {nombre:"Francia", img:"https://upload.wikimedia.org/wikipedia/en/c/c3/Flag_of_France.svg", opciones:["Francia","Italia","Bélgica","Países Bajos"]},
  {nombre:"Estados Unidos", img:"https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg", opciones:["Estados Unidos","Liberia","Francia","Chile"]},
  {nombre:"Canadá", img:"https://upload.wikimedia.org/wikipedia/commons/c/cf/Flag_of_Canada.svg", opciones:["Canadá","Suiza","Dinamarca","Japón"]},
  {nombre:"Japón", img:"https://upload.wikimedia.org/wikipedia/en/9/9e/Flag_of_Japan.svg", opciones:["Japón","Corea del Sur","China","Vietnam"]},
  {nombre:"México", img:"https://upload.wikimedia.org/wikipedia/commons/f/fc/Flag_of_Mexico.svg", opciones:["México","España","Argentina","Chile"]},
  {nombre:"Brasil", img:"https://upload.wikimedia.org/wikipedia/en/0/05/Flag_of_Brazil.svg", opciones:["Brasil","Argentina","Colombia","Perú"]},
  {nombre:"Argentina", img:"https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_Argentina.svg", opciones:["Argentina","Chile","Uruguay","Paraguay"]},
  {nombre:"Reino Unido", img:"https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg", opciones:["Reino Unido","Irlanda","Australia","Canadá"]},
  {nombre:"Irlanda", img:"https://upload.wikimedia.org/wikipedia/commons/4/45/Flag_of_Ireland.svg", opciones:["Irlanda","Italia","Francia","Bélgica"]},
  {nombre:"Alemania", img:"https://upload.wikimedia.org/wikipedia/en/b/ba/Flag_of_Germany.svg", opciones:["Alemania","Bélgica","Países Bajos","Luxemburgo"]},
  {nombre:"Noruega", img:"https://upload.wikimedia.org/wikipedia/commons/d/d9/Flag_of_Norway.svg", opciones:["Noruega","Suecia","Dinamarca","Finlandia"]},
  {nombre:"Suecia", img:"https://upload.wikimedia.org/wikipedia/commons/4/4c/Flag_of_Sweden.svg", opciones:["Suecia","Noruega","Finlandia","Dinamarca"]},
  {nombre:"Finlandia", img:"https://upload.wikimedia.org/wikipedia/commons/b/bc/Flag_of_Finland.svg", opciones:["Finlandia","Estonia","Suecia","Noruega"]},
  {nombre:"Dinamarca", img:"https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Denmark.svg", opciones:["Dinamarca","Noruega","Suecia","Islandia"]},
  {nombre:"Grecia", img:"https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_Greece.svg", opciones:["Grecia","Finlandia","Argentina","Uruguay"]},
  {nombre:"Turquía", img:"https://upload.wikimedia.org/wikipedia/commons/b/b4/Flag_of_Turkey.svg", opciones:["Turquía","Túnez","Argelia","Pakistán"]},
  {nombre:"Egipto", img:"https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Egypt.svg", opciones:["Egipto","Jordania","Irak","Yemen"]},
  {nombre:"Marruecos", img:"https://upload.wikimedia.org/wikipedia/commons/2/2c/Flag_of_Morocco.svg", opciones:["Marruecos","Argelia","Túnez","Libia"]},
  {nombre:"Sudáfrica", img:"https://upload.wikimedia.org/wikipedia/commons/a/af/Flag_of_South_Africa.svg", opciones:["Sudáfrica","Kenia","Nigeria","Zambia"]},
  {nombre:"Australia", img:"https://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Australia.svg", opciones:["Australia","Nueva Zelanda","Fiji","Reino Unido"]},
  {nombre:"Nueva Zelanda", img:"https://upload.wikimedia.org/wikipedia/commons/3/3e/Flag_of_New_Zealand.svg", opciones:["Nueva Zelanda","Australia","Fiji","Reino Unido"]},
  {nombre:"Fiyi", img:"https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Fiji.svg", opciones:["Fiyi","Vanuatu","Australia","Nueva Zelanda"]},
  {nombre:"Vanuatu", img:"https://upload.wikimedia.org/wikipedia/commons/6/6f/Flag_of_Vanuatu.svg", opciones:["Vanuatu","Fiji","Islas Salomón","Papúa Nueva Guinea"]},
  {nombre:"Samoa", img:"https://upload.wikimedia.org/wikipedia/commons/3/31/Flag_of_Samoa.svg", opciones:["Samoa","Tonga","Fiji","Vanuatu"]},
  {nombre:"Tonga", img:"https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Tonga.svg", opciones:["Tonga","Samoa","Fiji","Vanuatu"]},
  {nombre:"Kiribati", img:"https://upload.wikimedia.org/wikipedia/commons/d/d3/Flag_of_Kiribati.svg", opciones:["Kiribati","Tuvalu","Nauru","Palau"]},
  {nombre:"Tuvalu", img:"https://upload.wikimedia.org/wikipedia/commons/3/38/Flag_of_Tuvalu.svg", opciones:["Tuvalu","Kiribati","Nauru","Palau"]},
  {nombre:"Nauru", img:"https://upload.wikimedia.org/wikipedia/commons/3/30/Flag_of_Nauru.svg", opciones:["Nauru","Tuvalu","Kiribati","Palau"]},
  {nombre:"Palau", img:"https://upload.wikimedia.org/wikipedia/commons/4/48/Flag_of_Palau.svg", opciones:["Palau","Nauru","Tuvalu","Kiribati"]},
  {nombre:"Nepal", img:"https://upload.wikimedia.org/wikipedia/commons/9/9b/Flag_of_Nepal.svg", opciones:["Nepal","Bhutan","India","Bangladesh"]},
  {nombre:"Bhutan", img:"https://upload.wikimedia.org/wikipedia/commons/0/0c/Flag_of_Bhutan.svg", opciones:["Bhutan","Nepal","India","Sri Lanka"]},
  {nombre:"Laos", img:"https://upload.wikimedia.org/wikipedia/commons/5/56/Flag_of_Laos.svg", opciones:["Laos","Camboya","Tailandia","Vietnam"]},
  {nombre:"Camboya", img:"https://upload.wikimedia.org/wikipedia/commons/8/83/Flag_of_Cambodia.svg", opciones:["Camboya","Laos","Vietnam","Tailandia"]},
  {nombre:"Myanmar", img:"https://upload.wikimedia.org/wikipedia/commons/8/8c/Flag_of_Myanmar.svg", opciones:["Myanmar","Tailandia","Laos","Camboya"]},
  {nombre:"Brunei", img:"https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Brunei.svg", opciones:["Brunei","Malasia","Singapur","Indonesia"]},
  {nombre:"Timor Oriental", img:"https://upload.wikimedia.org/wikipedia/commons/2/26/Flag_of_East_Timor.svg", opciones:["Timor Oriental","Indonesia","Papúa Nueva Guinea","Malasia"]}
];

let nivel = 1, puntuacion = 0, record = 0, vidas = 3;
let tiempo = 7;
let currentIndex = 0;
let timer;

const banderaImg = document.getElementById("bandera");
const opcionesDiv = document.getElementById("opciones");
const infoDiv = document.getElementById("info");

function mostrarPregunta() {
    if(currentIndex >= paises.length || vidas <= 0){
        alert(`¡Juego terminado! Puntuación: ${puntuacion}, Récord: ${record}`);
        return;
    }

    let p = paises[currentIndex];
    banderaImg.src = p.img;
    opcionesDiv.innerHTML = "";
    p.opciones.forEach(op => {
        let btn = document.createElement("button");
        btn.textContent = op;
        btn.onclick = () => checkRespuesta(btn, op, p.nombre);
        opcionesDiv.appendChild(btn);
    });

    tiempoPregunta();
    actualizarInfo();
}

function tiempoPregunta() {
    clearInterval(timer);
    let tiempoRestante = tiempo - (nivel-1)*0.1;
    if(tiempoRestante < 3) tiempoRestante = 3;
    timer = setInterval(() => {
        tiempoRestante -= 0.1;
        actualizarInfo(tiempoRestante);
        if(tiempoRestante <= 0){
            clearInterval(timer);
            vidas--;
            currentIndex++;
            nivel++;
            mostrarPregunta();
        }
    }, 100);
}

function checkRespuesta(btn, seleccion, correcta) {
    clearInterval(timer);
    if(seleccion === correcta){
        btn.classList.add("correct");
        puntuacion++;
        if(puntuacion>record) record=puntuacion;
    } else {
        btn.classList.add("wrong");
        vidas--;
        Array.from(opcionesDiv.children).forEach(b => {
            if(b.textContent === correcta) b.classList.add("correct");
        });
    }
    setTimeout(()=>{
        currentIndex++;
        nivel++;
        mostrarPregunta();
    },700);
}

function actualizarInfo(t=tiempo){
    infoDiv.textContent = `Nivel: ${nivel} | Vidas: ${vidas} | Tiempo: ${t.toFixed(1)}s | Puntuación: ${puntuacion} | Récord: ${record}`;
}

// Reordenar aleatoriamente las opciones de cada país
paises.forEach(pais => {
    for (let i = pais.opciones.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pais.opciones[i], pais.opciones[j]] = [pais.opciones[j], pais.opciones[i]];
    }
});

mostrarPregunta();
