const preguntas = [
  {pais:"Estados Unidos", url:"https://flagcdn.com/w320/us.png", opciones:["Estados Unidos","Liberia","Francia","Chile"], nivel:1},
  {pais:"Canadá", url:"https://flagcdn.com/w320/ca.png", opciones:["Canadá","Suiza","Dinamarca","Japón"], nivel:1},
  {pais:"México", url:"https://flagcdn.com/w320/mx.png", opciones:["México","Argentina","Chile","España"], nivel:1},
  {pais:"Brasil", url:"https://flagcdn.com/w320/br.png", opciones:["Brasil","Argentina","Uruguay","Paraguay"], nivel:1},
  {pais:"Argentina", url:"https://flagcdn.com/w320/ar.png", opciones:["Argentina","Brasil","Chile","Uruguay"], nivel:1},
  {pais:"Reino Unido", url:"https://flagcdn.com/w320/gb.png", opciones:["Reino Unido","Australia","Nueva Zelanda","Canadá"], nivel:1},
  {pais:"Francia", url:"https://flagcdn.com/w320/fr.png", opciones:["Francia","Italia","Bélgica","Países Bajos"], nivel:2},
  {pais:"Alemania", url:"https://flagcdn.com/w320/de.png", opciones:["Alemania","Bélgica","Países Bajos","Austria"], nivel:2},
  {pais:"Italia", url:"https://flagcdn.com/w320/it.png", opciones:["Italia","Francia","España","Portugal"], nivel:2},
  {pais:"Japón", url:"https://flagcdn.com/w320/jp.png", opciones:["Japón","China","Corea del Sur","Corea del Norte"], nivel:2},
  {pais:"España", url:"https://flagcdn.com/w320/es.png", opciones:["España","Portugal","Francia","Italia"], nivel:2},
  {pais:"China", url:"https://flagcdn.com/w320/cn.png", opciones:["China","Japón","Vietnam","Corea del Norte"], nivel:2},
  {pais:"India", url:"https://flagcdn.com/w320/in.png", opciones:["India","Pakistán","Bangladesh","Sri Lanka"], nivel:2},
  {pais:"Rusia", url:"https://flagcdn.com/w320/ru.png", opciones:["Rusia","Bielorrusia","Ucrania","Kazajistán"], nivel:2},
  {pais:"Australia", url:"https://flagcdn.com/w320/au.png", opciones:["Australia","Nueva Zelanda","Fiyi","Reino Unido"], nivel:3},
  {pais:"Sudáfrica", url:"https://flagcdn.com/w320/za.png", opciones:["Sudáfrica","Kenia","Nigeria","Zambia"], nivel:3},
  {pais:"Corea del Sur", url:"https://flagcdn.com/w320/kr.png", opciones:["Corea del Sur","Corea del Norte","Japón","China"], nivel:3},
  {pais:"Egipto", url:"https://flagcdn.com/w320/eg.png", opciones:["Egipto","Jordania","Irak","Yemen"], nivel:3},
  {pais:"Turquía", url:"https://flagcdn.com/w320/tr.png", opciones:["Turquía","Túnez","Argelia","Pakistán"], nivel:3},
  {pais:"Grecia", url:"https://flagcdn.com/w320/gr.png", opciones:["Grecia","Finlandia","Argentina","Uruguay"], nivel:3},
  {pais:"Suecia", url:"https://flagcdn.com/w320/se.png", opciones:["Suecia","Noruega","Finlandia","Dinamarca"], nivel:3},
  {pais:"Noruega", url:"https://flagcdn.com/w320/no.png", opciones:["Noruega","Suecia","Dinamarca","Finlandia"], nivel:3},
  {pais:"Dinamarca", url:"https://flagcdn.com/w320/dk.png", opciones:["Dinamarca","Noruega","Suecia","Islandia"], nivel:3},
  {pais:"Finlandia", url:"https://flagcdn.com/w320/fi.png", opciones:["Finlandia","Estonia","Suecia","Noruega"], nivel:3},
  {pais:"Irlanda", url:"https://flagcdn.com/w320/ie.png", opciones:["Irlanda","Italia","Côte d’Ivoire","Francia"], nivel:3},
  {pais:"Bélgica", url:"https://flagcdn.com/w320/be.png", opciones:["Bélgica","Alemania","Países Bajos","Francia"], nivel:3},
  {pais:"Países Bajos", url:"https://flagcdn.com/w320/nl.png", opciones:["Países Bajos","Luxemburgo","Francia","Bélgica"], nivel:3},
  {pais:"Polonia", url:"https://flagcdn.com/w320/pl.png", opciones:["Polonia","Mónaco","Singapur","Seychelles"], nivel:4},
  {pais:"Nueva Zelanda", url:"https://flagcdn.com/w320/nz.png", opciones:["Nueva Zelanda","Australia","Fiji","Reino Unido"], nivel:4},
  {pais:"Israel", url:"https://flagcdn.com/w320/il.png", opciones:["Israel","Palestina","Jordania","Líbano"], nivel:4},
  {pais:"Malasia", url:"https://flagcdn.com/w320/my.png", opciones:["Malasia","Brunei","Singapur","Indonesia"], nivel:4},
  {pais:"Singapur", url:"https://flagcdn.com/w320/sg.png", opciones:["Singapur","Malasia","Brunei","Indonesia"], nivel:4},
  {pais:"Filipinas", url:"https://flagcdn.com/w320/ph.png", opciones:["Filipinas","Indonesia","Malasia","Tailandia"], nivel:4},
  {pais:"Vietnam", url:"https://flagcdn.com/w320/vn.png", opciones:["Vietnam","Tailandia","Laos","Camboya"], nivel:4},
  {pais:"Tailandia", url:"https://flagcdn.com/w320/th.png", opciones:["Tailandia","Vietnam","Laos","Camboya"], nivel:4},
  {pais:"Marruecos", url:"https://flagcdn.com/w320/ma.png", opciones:["Marruecos","Argelia","Túnez","Libia"], nivel:4},
  {pais:"Argelia", url:"https://flagcdn.com/w320/dz.png", opciones:["Argelia","Marruecos","Libia","Túnez"], nivel:4},
  {pais:"Nigeria", url:"https://flagcdn.com/w320/ng.png", opciones:["Nigeria","Italia","Irlanda","Pakistán"], nivel:4},
  {pais:"Kenia", url:"https://flagcdn.com/w320/ke.png", opciones:["Kenia","Sudáfrica","Zambia","Etiopía"], nivel:4},
  {pais:"Sudáfrica", url:"https://flagcdn.com/w320/za.png", opciones:["Sudáfrica","Kenia","Nigeria","Zambia"], nivel:4},
  {pais:"Australia", url:"https://flagcdn.com/w320/au.png", opciones:["Australia","Nueva Zelanda","Fiji","Reino Unido"], nivel:4},
  {pais:"Nueva Zelanda", url:"https://flagcdn.com/w320/nz.png", opciones:["Nueva Zelanda","Australia","Fiji","Reino Unido"], nivel:4},
  {pais:"Fiyi", url:"https://flagcdn.com/w320/fj.png", opciones:["Fiyi","Vanuatu","Australia","Nueva Zelanda"], nivel:4},
  {pais:"Vanuatu", url:"https://flagcdn.com/w320/vu.png", opciones:["Vanuatu","Fiyi","Islas Salomón","Papúa Nueva Guinea"], nivel:4},
  {pais:"Islas Salomón", url:"https://flagcdn.com/w320/sb.png", opciones:["Islas Salomón","Vanuatu","Papúa Nueva Guinea","Fiyi"], nivel:4}
];

let indice = 0;
let puntaje = 0;
let tiempo = 10;
let record = localStorage.getItem('recordOpciones') || 0;
let timer;

const imgBandera = document.getElementById('bandera');
const opcionesContainer = document.getElementById('opcionesContainer');
const nivelDiv = document.getElementById('nivel');
const puntajeDiv = document.getElementById('puntaje');
const tiempoDiv = document.getElementById('tiempo');

function mostrarPregunta() {
  if(indice >= preguntas.length){
    alert(`¡Juego terminado! Tu puntuación: ${puntaje}`);
    if(puntaje > record) localStorage.setItem('recordOpciones', puntaje);
    location.reload();
    return;
  }

  const p = preguntas[indice];
  imgBandera.src = p.url;
  nivelDiv.textContent = `Nivel: ${p.nivel}`;
  opcionesContainer.innerHTML = '';
  
  // Temporizador dinámico según dificultad
  tiempo = Math.max(10 - (p.nivel-1)*2, 3); // Nivel 1:10s, Nivel 2:8s, Nivel3:6s, Nivel4:4s mínimo 3s
  tiempoDiv.textContent = `Tiempo: ${tiempo}`;

// Barajar opciones
const opcionesBarajadas = [...p.opciones].sort(() => Math.random() - 0.5);

opcionesBarajadas.forEach(op => {
    const btn = document.createElement('button');
    btn.className = 'opcion';
    btn.textContent = op;
    btn.onclick = () => {
        clearInterval(timer);
        const botones = opcionesContainer.querySelectorAll('.opcion');
        botones.forEach(b => {
            if(b.textContent === p.pais) b.style.background = 'green';
            if(b.textContent === op && op !== p.pais) b.style.background = 'red';
            b.disabled = true;
        });

        if(op === p.pais) puntaje++;
        puntajeDiv.textContent = `Puntuación: ${puntaje} | Record: ${record}`;

        setTimeout(() => {
            indice++;
            mostrarPregunta();
        }, 1000);
    };
    opcionesContainer.appendChild(btn);
});


  clearInterval(timer);
  timer = setInterval(() => {
    tiempo--;
    tiempoDiv.textContent = `Tiempo: ${tiempo}`;
    if(tiempo <= 0){
      clearInterval(timer);
      const botones = opcionesContainer.querySelectorAll('.opcion');
      botones.forEach(b => {
        if(b.textContent === p.pais) b.style.background = 'green';
        b.disabled = true;
      });
      setTimeout(() => {
        indice++;
        mostrarPregunta();
      }, 1000);
    }
  }, 1000);
}

// Inicializar juego
puntajeDiv.textContent = `Puntuación: ${puntaje} | Record: ${record}`;

mostrarPregunta();
