const readline = require("readline-sync");

// =======================
// 🎮 BANCO DE PALAVRAS
// =======================
const categorias = {
  tecnologia: ["javascript", "python", "computador"],
  animais: ["elefante", "cachorro", "girafa"],
  frutas: ["banana", "maca", "abacaxi"],
};

// =======================
// 🎮 ESTADO DO JOGO
// =======================
let jogador = "";
let palavra = "";
let palavraOculta = [];
let letrasUsadas = [];
let erros = 0;
const maxErros = 6;

// =======================
// 🎯 ESCOLHER PALAVRA
// =======================
function escolherPalavra() {
  const nomesCategorias = Object.keys(categorias);

  const categoria =
    nomesCategorias[Math.floor(Math.random() * nomesCategorias.length)];

  const listaPalavras = categorias[categoria];

  palavra =
    listaPalavras[Math.floor(Math.random() * listaPalavras.length)];

  console.log(`\n📚 Categoria escolhida: ${categoria.toUpperCase()}`);
}

// =======================
// 🔧 INICIAR JOGO
// =======================
function iniciarJogo() {
  jogador = readline.question("Digite seu nome: ");

  escolherPalavra();

  palavraOculta = Array(palavra.length).fill("_");
  letrasUsadas = [];
  erros = 0;

  console.log("\n🎮 Jogo iniciado!");
  jogar();
}

// =======================
// 📊 MOSTRAR ESTADO
// =======================
function mostrarEstado() {
  console.log("\n======================");
  console.log("Palavra:", palavraOculta.join(" "));
  console.log("Letras usadas:", letrasUsadas.join(", ") || "nenhuma");
  console.log(`Erros: ${erros}/${maxErros}`);
  console.log("======================");
}

// =======================
// 🎯 PROCESSAR LETRA
// =======================
function processarLetra(letra) {
  letra = letra.toLowerCase();

  if (letrasUsadas.includes(letra)) {
    console.log("⚠️ Você já tentou essa letra!");
    return;
  }

  letrasUsadas.push(letra);

  if (palavra.includes(letra)) {
    for (let i = 0; i < palavra.length; i++) {
      if (palavra[i] === letra) {
        palavraOculta[i] = letra;
      }
    }
  } else {
    erros++;
    console.log("❌ Letra incorreta!");
  }
}

// =======================
// 🧠 VERIFICAR FIM DE JOGO
// =======================
function verificarFim() {
  if (!palavraOculta.includes("_")) {
    console.log(`\n🎉 Parabéns ${jogador}, você venceu!`);
    console.log("📌 Palavra:", palavra);
    return true;
  }

  if (erros >= maxErros) {
    console.log(`\n💀 Você perdeu, ${jogador}!`);
    console.log("📌 Palavra correta era:", palavra);
    return true;
  }

  return false;
}

// =======================
// 🔁 LOOP DO JOGO
// =======================
function jogar() {
  mostrarEstado();

  const letra = readline.question("Digite uma letra: ");

  processarLetra(letra);

  if (verificarFim()) {
    jogarNovamente();
    return;
  }

  jogar();
}

// =======================
// 🔄 JOGAR NOVAMENTE
// =======================
function jogarNovamente() {
  const resposta = readline.question("\nDeseja jogar novamente? (s/n): ");

  if (resposta.toLowerCase() === "s") {
    iniciarJogo();
  } else {
    console.log("\n👋 Obrigado por jogar!");
    process.exit();
  }
}

// =======================
// ▶️ START DO JOGO
// =======================
iniciarJogo();