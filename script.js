const botao = document.getElementById("btnBuscar");
const resultado = document.getElementById("resultado");
const inputPais = document.getElementById("inputPais");

function mostrarPais(pais) {
  resultado.innerHTML = "";

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${pais.bandeira}" alt="Bandeira do país">
    <h2>${pais.nome}</h2>
    <p><strong>Capital:</strong> ${pais.capital}</p>
    <p><strong>Região:</strong> ${pais.regiao}</p>
    <p><strong>População:</strong> ${pais.populacao.toLocaleString()}</p>
  `;

  resultado.appendChild(card);
}

async function buscarPais() {
  try {
    const nome = inputPais.value.trim();

    if (!nome) {
      alert("Digite um país!");
      return;
    }

    const resposta = await fetch(`https://restcountries.com/v3.1/name/${nome}`);

    if (!resposta.ok) {
      throw new Error("Erro na requisição");
    }

    const dados = await resposta.json();
    const pais = dados[0];

    const info = {
      nome: pais.name.common,
      bandeira: pais.flags.png,
      capital: pais.capital ? pais.capital[0] : "N/A",
      regiao: pais.region,
      populacao: pais.population
    };

    mostrarPais(info);

  } catch (erro) {
    resultado.innerHTML = "<p style='color:white;'>País não encontrado </p>";
    console.error(erro);
  }
}

botao.addEventListener("click", buscarPais);