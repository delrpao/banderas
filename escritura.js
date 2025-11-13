const flagImg = document.getElementById('flag');
const respuestaInput = document.getElementById('respuesta');
const submitBtn = document.getElementById('submitBtn');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');
const menuBtn = document.getElementById('menuBtn');
const scoreEl = document.getElementById('score');
const recordEl = document.getElementById('record');
const nivelEl = document.getElementById('nivel');
const timerEl = document.getElementById('timer');

let currentIndex = 0;
let score = 0;
let record = localStorage.getItem('recordBanderas') || 0;
recordEl.textContent = record;
let timeLeft = 10;
let timer;

// 🔹 50 países exactos, divididos en 4 niveles
const niveles = {
  1: ["Estados Unidos","Canadá","México","Brasil","Argentina","Reino Unido","Francia","Alemania","Italia","Japón","España","China"],
  2: ["India","Rusia","Australia","Sudáfrica","Corea del Sur","Egipto","Turquía","Grecia","Suecia","Noruega","Dinamarca","Finlandia"],
  3: ["Irlanda","Bélgica","Países Bajos","Suiza","Nueva Zelanda","Israel","Malasia","Singapur","Filipinas","Vietnam","Tailandia","Marruecos"],
  4: ["Argelia","Nigeria","Kenia","Jordania","Omán","Yemen","Kuwait","Qatar","Baréin","Líbano","Seychelles","Comoras","Vanuatu","Fiyi"]
};

const banderas = [...niveles[1], ...niveles[2], ...niveles[3], ...niveles[4]];

// Asignar códigos de bandera para flagcdn
const countryCodes = {
  "Estados Unidos":"us","Canadá":"ca","México":"mx","Brasil":"br","Argentina":"ar",
  "Reino Unido":"gb","Francia":"fr","Alemania":"de","Italia":"it","Japón":"jp","España":"es","China":"cn",
  "India":"in","Rusia":"ru","Australia":"au","Sudáfrica":"za","Corea del Sur":"kr","Egipto":"eg",
  "Turquía":"tr","Grecia":"gr","Suecia":"se","Noruega":"no","Dinamarca":"dk","Finlandia":"fi",
  "Irlanda":"ie","Bélgica":"be","Países Bajos":"nl","Suiza":"ch","Nueva Zelanda":"nz","Israel":"il",
  "Malasia":"my","Singapur":"sg","Filipinas":"ph","Vietnam":"vn","Tailandia":"th","Marruecos":"ma",
  "Argelia":"dz","Nigeria":"ng","Kenia":"ke","Jordania":"jo","Omán":"om","Yemen":"ye",
  "Kuwait":"kw","Qatar":"qa","Baréin":"bh","Líbano":"lb","Seychelles":"sc","Comoras":"km",
  "Vanuatu":"vu","Fiyi":"fj"
};

function showFlag() {
  if(currentIndex >= banderas.length){
    feedback.textContent = `🎉 Fin del juego. Puntuación total: ${score}`;
    clearInterval(timer);
    nextBtn.disabled = true;
    submitBtn.disabled = true;
    return;
  }
  const pais = banderas[currentIndex];
  const codigo = countryCodes[pais].toLowerCase();
  flagImg.src = `https://flagcdn.com/w320/${codigo}.png`;
  flagImg.alt = pais;
  respuestaInput.value = '';
  feedback.textContent = '';
  nivelEl.textContent = getNivelActual();
  resetTimer();
}

function getNivelActual(){
  if(currentIndex<12) return 1;
  if(currentIndex<24) return 2;
  if(currentIndex<36) return 3;
  return 4;
}

function resetTimer(){
  clearInterval(timer);
  timeLeft = 10;
  timerEl.textContent = timeLeft;
  timer = setInterval(()=>{
    timeLeft--;
    timerEl.textContent = timeLeft;
    if(timeLeft<=0){
      clearInterval(timer);
      feedback.textContent = `⏰ Tiempo agotado. Era ${banderas[currentIndex]}`;
      nextBtn.disabled = false;
      submitBtn.disabled = true;
    }
  },1000);
}

function checkAnswer(){
  const pais = banderas[currentIndex].toLowerCase();
  const respuesta = respuestaInput.value.trim().toLowerCase();
  const nivel = getNivelActual();
  const dist = levenshtein(respuesta, pais);
  const tolerancia = nivel===1?2: nivel===2?1:0;
  if(dist<=tolerancia || pais.includes(respuesta)){
    feedback.textContent = '✅ ¡Correcto!';
    score++;
    scoreEl.textContent = score;
  }else{
    feedback.textContent = `❌ Era ${banderas[currentIndex]}`;
  }
  clearInterval(timer);
  nextBtn.disabled = false;
  submitBtn.disabled = true;
  if(score>record){
    record = score;
    localStorage.setItem('recordBanderas',record);
    recordEl.textContent = record;
  }
}

function levenshtein(a,b){
  const dp = Array(a.length+1).fill().map(()=>Array(b.length+1).fill(0));
  for(let i=0;i<=a.length;i++) dp[i][0]=i;
  for(let j=0;j<=b.length;j++) dp[0][j]=j;
  for(let i=1;i<=a.length;i++){
    for(let j=1;j<=b.length;j++){
      const cost = a[i-1]===b[j-1]?0:1;
      dp[i][j]=Math.min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+cost);
    }
  }
  return dp[a.length][b.length];
}

submitBtn.addEventListener('click', checkAnswer);
nextBtn.addEventListener('click',()=>{
  currentIndex++;
  nextBtn.disabled=true;
  submitBtn.disabled=false;
  showFlag();
});
menuBtn.addEventListener('click',()=> window.location.href='index.html');

showFlag();
