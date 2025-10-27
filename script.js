// Variáveis de dados simuladas
let carros = [
  { id: 1, modelo: "Fusca", marca: "Volkswagen", disponivel: true, precoDia: 100 },
  { id: 2, modelo: "Civic", marca: "Honda", disponivel: true, precoDia: 150 },
  { id: 3, modelo: "Corolla", marca: "Toyota", disponivel: true, precoDia: 180 },
  { id: 4, modelo: "Mustang", marca: "Ford", disponivel: true, precoDia: 350 },
  { id: 5, modelo: "Kwid", marca: "Renault", disponivel: true, precoDia: 90 }
];

let clientes = [
  { id: 1, nome: "João Silva" },
  { id: 2, nome: "Maria Oliveira" },
  { id: 3, nome: "Carlos Souza" },
  { id: 4, nome: "Ana Pereira" },
  { id: 5, nome: "Felipe Costa" }
];

let reservas = [];

// Função para navegação entre páginas
function showPage(pageId) {
  const pages = document.querySelectorAll('.page');

  // Remover a classe 'active' de todas as páginas
  pages.forEach(page => page.classList.remove('active'));

  // Adicionar a classe 'active' na página selecionada
  const selectedPage = document.getElementById(pageId);
  selectedPage.classList.add('active');

  // Atualizar o conteúdo conforme a página selecionada
  if (pageId === 'carros') {
    listarCarros();  // Listar carros
  } else if (pageId === 'clientes') {
    listarClientes();  // Listar clientes
  } else if (pageId === 'reservas') {
    atualizarFormularioReserva();  // Atualizar o formulário de reservas
  }
}

// Carros - Listar todos os carros na tela
function listarCarros() {
  const carrosSection = document.getElementById('carros-lista');
  carrosSection.innerHTML = '';  // Limpa a lista antes de adicionar os carros

  carros.forEach(carro => {
    carrosSection.innerHTML += `
      <li>
        <strong>${carro.modelo} (${carro.marca})</strong><br>
        Preço: R$ ${carro.precoDia}/dia<br>
        ${carro.disponivel ? 'Disponível' : 'Indisponível'}
      </li>
    `;
  });
}

// Clientes - Listar clientes
function listarClientes() {
  const clientesSection = document.getElementById('clientes-lista');
  clientesSection.innerHTML = '';  // Limpa a lista antes de adicionar os clientes

  clientes.forEach(cliente => {
    clientesSection.innerHTML += `<li>${cliente.nome}</li>`;
  });
}

// Atualizar o formulário de reservas
function atualizarFormularioReserva() {
  const carroSelect = document.getElementById('carro');
  const clienteSelect = document.getElementById('cliente');
  
  // Limpar os selects
  carroSelect.innerHTML = '';
  clienteSelect.innerHTML = '';
  
  // Carregar carros disponíveis
  carros.forEach(carro => {
    if (carro.disponivel) {
      const option = document.createElement('option');
      option.value = carro.id;
      option.textContent = `${carro.modelo} (${carro.marca}) - R$ ${carro.precoDia}/dia`;
      carroSelect.appendChild(option);
    }
  });

  // Carregar clientes
  clientes.forEach(cliente => {
    const option = document.createElement('option');
    option.value = cliente.id;
    option.textContent = cliente.nome;
    clienteSelect.appendChild(option);
  });
}

// Função para adicionar uma nova reserva
function adicionarReserva(event) {
  event.preventDefault();  // Evitar que a página seja recarregada ao enviar o formulário

  const carroId = document.getElementById('carro').value;
  const clienteId = document.getElementById('cliente').value;
  const dias = document.getElementById('dias').value;

  // Verificar se todos os campos estão preenchidos
  if (!carroId || !clienteId || !dias) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  // Encontrar o carro e o cliente selecionados
  const carroSelecionado = carros.find(carro => carro.id == carroId);
  const clienteSelecionado = clientes.find(cliente => cliente.id == clienteId);

  // Criar um objeto de reserva
  const reserva = {
    carro: carroSelecionado,
    cliente: clienteSelecionado,
    dias: dias,
    total: carroSelecionado.precoDia * dias
  };

  // Adicionar a reserva à lista
  reservas.push(reserva);

  // Exibir as reservas na lista
  listarReservas();

  // Limpar o formulário
  document.getElementById('form-reserva').reset();
}

// Função para listar as reservas
function listarReservas() {
  const reservasSection = document.getElementById('reservas-lista');
  reservasSection.innerHTML = '';  // Limpar antes de adicionar novas reservas

  reservas.forEach(reserva => {
    reservasSection.innerHTML += `
      <li>
        Cliente: ${reserva.cliente.nome}<br>
        Carro: ${reserva.carro.modelo} (${reserva.carro.marca})<br>
        Dias: ${reserva.dias} | Total: R$ ${reserva.total}
      </li>
    `;
  });
}

// Adicionar o evento de envio do formulário de reserva
document.getElementById('form-reserva').addEventListener('submit', adicionarReserva);

// Iniciar com a página principal
showPage('home');

