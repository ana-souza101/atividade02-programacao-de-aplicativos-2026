let oficinas = [
  {
    id: 1,
    nome: "Introdução à impressão 3D",
    categoria: "Tecnologia",
    vagas: 12,
    data: "2026-12-08",
    turno: "Manhã",
    cargaHoraria: 4,
    descricao: "Prepare um modelo simples para impressão.",
  },
  {
    id: 2,
    nome: "Prototipagem de interfaces",
    categoria: "Design",
    vagas: 18,
    data: "2026-12-10",
    turno: "Noite",
    cargaHoraria: 3,
    descricao: "Esboce as telas de um aplicativo.",
  },
];

let id = 3;


function mostrarOficinas() {

  const listaOficinas = document.getElementById("lista-oficinas");


  listaOficinas.innerHTML = "";

  for (var oficina of oficinas) {

    listaOficinas.innerHTML += ` 
        <li>
            <span class="categoria">${oficina.categoria}</span>
            <h3>${oficina.nome}</h3>
            <p>${oficina.detalhes}</p>
            <p>${oficina.vagas}</p>
            <p>${oficina.turno} - ${oficina.data}</p>
            <p>${oficina.cargaHoraria}</p>
            <p>${oficina.descricao}</p>
            <div class="acoes-card">
                <button type="button" class="secundario editar" onclick="editar('${oficina.nome}')">Editar</button>
                <button type="button" class="excluir"  onclick="deletar('${oficina.nome}')">Excluir</button>
            </div>
        </li>
    `

  }


}

function cadastrarOficinas() {

  var idNovo = id;
  var nome = document.getElementById("nome").value
  var categoria = document.getElementById("categoria").value
  var vagas = document.getElementById("vagas").value
  var data = document.getElementById("data").value
  var turno = document.getElementById("turno").value
  var cargaHoraria = document.getElementById("carga-horaria").value
  var descricao = document.getElementById("descricao").value

  var novaOficina = {
    id: idNovo,
    nome,
    categoria,
    vagas,
    data,
    turno,
    cargaHoraria,
    descricao
  }

  oficinas.push(novaOficina);

  mostrarOficinas();

  document.getElementById("nome").value = ""
  document.getElementById("categoria").value = ""
  document.getElementById("vagas").value = ""
  document.getElementById("data").value = ""
  document.getElementById("turno").value = ""
  document.getElementById("carga-horaria").value = ""
  document.getElementById("descricao").value = ""

}

function editar(nome) {
  var i = oficinas.findIndex(item => item.nome === nome);

  document.getElementById("nome").value = oficinas[i].nome
  document.getElementById("categoria").value = oficinas[i].categoria
  document.getElementById("vagas").value = oficinas[i].vagas
  document.getElementById("data").value = oficinas[i].data
  document.getElementById("turno").value = oficinas[i].turno;
  document.getElementById("carga-horaria").value = oficinas[i].turno;
  document.getElementById("descricao").value = oficinas[i].turno;

  mostrarOficinas()

}

function deletar(nome) {
  var querDeletar = confirm("Deseja mesmo apagar o objeto " + "' " + nome + " '");
  if (querDeletar === false) {
    return;
  }

  oficinas = oficinas.filter((item) => item.nome !== nome);
  mostrarOficinas();
}


mostrarOficinas();