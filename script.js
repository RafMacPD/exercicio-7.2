const formularioBusca = document.querySelector("#formulario-busca");
const campoBusca = document.querySelector("#campo-busca");
const listaUsuarios = document.querySelector("#lista-usuarios");
const mensagem = document.querySelector("#mensagem");
const botaoBuscar = formularioBusca.querySelector("button");

function exibirMensagem(texto, tipo = "info") {
  mensagem.textContent = texto;
  mensagem.classList.toggle("erro", tipo === "erro");
}

function limparResultados() {
  listaUsuarios.innerHTML = "";
}

function criarItemUsuario(usuario) {
  const item = document.createElement("li");
  item.className = "usuario";

  const avatar = document.createElement("img");
  avatar.src = usuario.avatar_url;
  avatar.alt = `Avatar de ${usuario.login}`;

  const dados = document.createElement("div");

  const nome = document.createElement("strong");
  nome.textContent = usuario.login;

  const link = document.createElement("a");
  link.href = usuario.html_url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Ver perfil";

  dados.append(nome, link);
  item.append(avatar, dados);

  return item;
}

function exibirUsuarios(usuarios) {
  limparResultados();

  usuarios.forEach((usuario) => {
    listaUsuarios.appendChild(criarItemUsuario(usuario));
  });
}

async function buscarUsuarios(termo) {
  const resposta = await fetch(`https://api.github.com/search/users?q=${encodeURIComponent(termo)}`);

  if (!resposta.ok) {
    throw new Error("Não foi possível buscar usuários agora.");
  }

  return resposta.json();
}

formularioBusca.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const termo = campoBusca.value.trim();

  if (termo === "") {
    limparResultados();
    exibirMensagem("Digite um nome para pesquisar.", "erro");
    campoBusca.focus();
    return;
  }

  botaoBuscar.disabled = true;
  exibirMensagem("Buscando usuários...");
  limparResultados();

  try {
    const dados = await buscarUsuarios(termo);

    if (dados.items.length === 0) {
      exibirMensagem("Não foram encontrados usuários para esta pesquisa");
      return;
    }

    exibirMensagem(`${dados.items.length} usuário(s) encontrado(s).`);
    exibirUsuarios(dados.items);
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  } finally {
    botaoBuscar.disabled = false;
  }
});
