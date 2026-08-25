const ULTIMAS_VIAGENS_MOCK = [
  { id: '1', origem: 'Oriximiná', destino: 'Manaus', data: '02/01/2025' },
  { id: '2', origem: 'Manaus', destino: 'Oriximiná', data: '15/01/2025' },
  { id: '3', origem: 'Oriximiná', destino: 'Santarém', data: '17/01/2025' },
  { id: '4', origem: 'Santarém', destino: 'Óbidos', data: '19/01/2025' },
  { id: '5', origem: 'Óbidos', destino: 'Santarém', data: '22/01/2025' },
  { id: '6', origem: 'Santarém', destino: 'Manaus', data: '27/01/2025' },
];

/**
 * Busca as últimas viagens do cliente logado, pra Home do cliente.
 * @param {string} usuarioId
 * @returns {Promise<Array>}
 */
export async function buscarUltimasViagens(usuarioId) {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return ULTIMAS_VIAGENS_MOCK;
}

const VIAGENS_POR_MES_MOCK = [
  { id: '1', mes: 1, origem: 'Oriximiná', destino: 'Santarém', data: '03/02/2025' },
  { id: '2', mes: 1, origem: 'Santarém', destino: 'Oriximiná', data: '06/02/2025' },
  { id: '3', mes: 1, origem: 'Oriximiná', destino: 'Santarém', data: '10/02/2025' },
  { id: '4', mes: 1, origem: 'Santarém', destino: 'Oriximiná', data: '13/02/2025' },
  { id: '5', mes: 1, origem: 'Oriximiná', destino: 'Santarém', data: '17/02/2025' },
  { id: '6', mes: 1, origem: 'Santarém', destino: 'Oriximiná', data: '20/02/2025' },
  { id: '7', mes: 1, origem: 'Oriximiná', destino: 'Santarém', data: '24/02/2025' },
  { id: '8', mes: 1, origem: 'Santarém', destino: 'Oriximiná', data: '27/02/2025' },
];

/**
 * Busca as viagens da embarcação/empresa num mês específico, pra Home do atendente.
 * @param {number} mes - 0 (janeiro) a 11 (dezembro)
 * @returns {Promise<Array>}
 */
export async function buscarViagensDoMes(mes) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return VIAGENS_POR_MES_MOCK.filter((viagem) => viagem.mes === mes);
}