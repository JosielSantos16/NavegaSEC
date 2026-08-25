const EMPRESAS_MOCK = [
  {
    id: '1',
    nome: 'Laranja Marítima',
    cidade: 'Santarém',
    emoji: '🍊',
    descricao: 'Conectando portos com energia e frescor.',
    cnpj: '01.123.456/0001-10',
    sede: 'Santarém',
    endereco: 'Rua Antônio Freitas',
    numero: '8415',
    bairro: 'Centro',
    email: 'laranja@maritima.com',
    telefone: '(93) 98448-1234',
    embarcacoes: [
      {
        id: 'e1',
        nome: 'Ferry Boat 1',
        capacidadePassageiros: 350,
        quantidadeTripulantes: 25,
        capacidadeCarga: '8t',
        status: 'Em funcionamento',
        ultimaVistoria: '02/03/2025',
      },
      {
        id: 'e2',
        nome: 'Ferry Boat 2',
        capacidadePassageiros: 400,
        quantidadeTripulantes: 30,
        capacidadeCarga: '10t',
        status: 'Em funcionamento',
        ultimaVistoria: '12/07/2015',
      },
    ],
  },
  {
    id: '2',
    nome: 'Banana Navegações',
    cidade: 'Manaus',
    emoji: '🍌',
    descricao: 'Transporte confiável pra qualquer destino.',
    cnpj: '02.234.567/0001-21',
    sede: 'Manaus',
    endereco: 'Av. Rio Negro',
    numero: '120',
    bairro: 'Educandos',
    email: 'contato@banananavegacoes.com',
    telefone: '(92) 98123-4567',
    embarcacoes: [
      {
        id: 'e3',
        nome: 'Barco Sol Nascente',
        capacidadePassageiros: 280,
        quantidadeTripulantes: 18,
        capacidadeCarga: '6t',
        status: 'Em manutenção',
        ultimaVistoria: '20/01/2025',
      },
    ],
  },
  {
    id: '3',
    nome: 'Uva Azul Logística',
    cidade: 'Oriximiná',
    emoji: '🍇',
    descricao: 'Eficiência e segurança pelos seus mares.',
    cnpj: '03.345.678/0001-32',
    sede: 'Oriximiná',
    endereco: 'Rua das Palmeiras',
    numero: '55',
    bairro: 'Centro',
    email: 'contato@uvaazul.com',
    telefone: '(93) 98765-4321',
    embarcacoes: [],
  },
  {
    id: '4',
    nome: 'Açaí Express',
    cidade: 'Manaus',
    emoji: '🫐',
    descricao: 'Rapidez e robustez no transporte marítimo.',
    cnpj: '04.456.789/0001-43',
    sede: 'Manaus',
    endereco: 'Av. Ephigênio Salles',
    numero: '900',
    bairro: 'Aleixo',
    email: 'contato@acaiexpress.com',
    telefone: '(92) 98456-7890',
    embarcacoes: [],
  },
];

const PASSAGEIRO_MOCK = {
  nome: 'Nattan da Silva Lobato',
  naturalidade: 'Oriximiná - Pará',
  dataNascimento: '01/01/2000',
  sexo: 'Masculino',
  endereco: 'Rua João 12',
  numero: '1234',
  bairro: 'Centro',
  email: 'nattan123@email.com',
  telefone: '(93) 99124-3567',
};

export async function listarEmpresas() {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return EMPRESAS_MOCK;
}

export async function buscarEmpresaPorCnpj(cnpj) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  if (!cnpj || cnpj.trim().length === 0) return null;
  return EMPRESAS_MOCK[0];
}

export async function buscarPassageiroPorCpf(cpf) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  if (!cpf || cpf.trim().length === 0) return null;
  return PASSAGEIRO_MOCK;
}