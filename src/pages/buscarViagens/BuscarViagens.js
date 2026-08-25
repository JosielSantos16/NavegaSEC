import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import Calendar from '../../components/calendar/Calendar';
import {
  Container,
  HeaderBar,
  HeaderTitle,
  MenuButton,
  Content,
  Form,
  DateFieldWrapper,
  DateFieldText,
  ButtonRow,
  ButtonHalf,
  ButtonText,
  ResultsList,
  TripItem,
  TripRoute,
  TripRight,
  TripDate,
  EmptyText,
} from './buscarViagensStyle';

const VIAGENS_MOCK = [
  { id: '1', origem: 'Manaus', destino: 'Oriximiná', data: '15/01/2025' },
  { id: '2', origem: 'Oriximiná', destino: 'Santarém', data: '17/01/2025' },
  { id: '3', origem: 'Santarém', destino: 'Óbidos', data: '19/01/2025' },
  { id: '4', origem: 'Óbidos', destino: 'Santarém', data: '22/01/2025' },
  { id: '5', origem: 'Santarém', destino: 'Manaus', data: '27/01/2025' },
];

function formatarData(dia, mes, ano) {
  if (!dia) return null;
  return `${String(dia).padStart(2, '0')}/${String(mes + 1).padStart(2, '0')}/${ano}`;
}

export default function BuscarViagens() {
  const navigation = useNavigation();
  const router = useRouter();

  const [mesAtual, setMesAtual] = useState(0);
  const [anoAtual, setAnoAtual] = useState(2025);

  const [campoAberto, setCampoAberto] = useState(null);

  const [dataInicio, setDataInicio] = useState(null); 
  const [dataFim, setDataFim] = useState(null);

  const [resultados, setResultados] = useState(null); 

  function irParaMesAnterior() {
    if (mesAtual === 0) {
      setMesAtual(11);
      setAnoAtual((a) => a - 1);
    } else {
      setMesAtual((m) => m - 1);
    }
  }

  function irParaProximoMes() {
    if (mesAtual === 11) {
      setMesAtual(0);
      setAnoAtual((a) => a + 1);
    } else {
      setMesAtual((m) => m + 1);
    }
  }

  function handleSelecionarDia(dia) {
    const nova = { dia, mes: mesAtual, ano: anoAtual };
    if (campoAberto === 'inicio') {
      setDataInicio(nova);
    } else if (campoAberto === 'fim') {
      setDataFim(nova);
    }
    setCampoAberto(null); 
  }

  function handleAbrirCampo(campo) {
    setCampoAberto(campoAberto === campo ? null : campo);
  }

  function handleVoltar() {
    router.back();
  }

  function handleBuscar() {
    console.log('Buscar viagens entre:', dataInicio, dataFim);
    setResultados(VIAGENS_MOCK);
  }

  function handleAbrirViagem(viagem) {
    router.push({
      pathname: '/drawer/informacoes-viagem',
      params: viagem,
    });
  }

  const diaSelecionadoNoMesAtual =
    campoAberto === 'inicio'
      ? dataInicio && dataInicio.mes === mesAtual && dataInicio.ano === anoAtual
        ? [dataInicio.dia]
        : []
      : campoAberto === 'fim'
      ? dataFim && dataFim.mes === mesAtual && dataFim.ano === anoAtual
        ? [dataFim.dia]
        : []
      : [];

  return (
    <Container>
      <HeaderBar>
        <HeaderTitle>Buscar viagens</HeaderTitle>
        <MenuButton onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Ionicons name="menu" size={28} color="#ffffff" />
        </MenuButton>
      </HeaderBar>

      <Content>
        <Form>
          <DateFieldWrapper onPress={() => handleAbrirCampo('inicio')}>
            <DateFieldText hasValue={!!dataInicio}>
              {dataInicio
                ? formatarData(dataInicio.dia, dataInicio.mes, dataInicio.ano)
                : 'Data início'}
            </DateFieldText>
            <Ionicons
              name={campoAberto === 'inicio' ? 'chevron-up' : 'chevron-down'}
              size={20}
              color="#5C6E91"
            />
          </DateFieldWrapper>

          {campoAberto === 'inicio' && (
            <Calendar
              mes={mesAtual}
              ano={anoAtual}
              diasSelecionados={diaSelecionadoNoMesAtual}
              onSelecionarDia={handleSelecionarDia}
              onMesAnterior={irParaMesAnterior}
              onProximoMes={irParaProximoMes}
              corSelecionado="#3D4E7C"
              formatoLabel="curto"
            />
          )}

          <DateFieldWrapper onPress={() => handleAbrirCampo('fim')}>
            <DateFieldText hasValue={!!dataFim}>
              {dataFim ? formatarData(dataFim.dia, dataFim.mes, dataFim.ano) : 'Data fim'}
            </DateFieldText>
            <Ionicons
              name={campoAberto === 'fim' ? 'chevron-up' : 'chevron-down'}
              size={20}
              color="#5C6E91"
            />
          </DateFieldWrapper>

          {campoAberto === 'fim' && (
            <Calendar
              mes={mesAtual}
              ano={anoAtual}
              diasSelecionados={diaSelecionadoNoMesAtual}
              onSelecionarDia={handleSelecionarDia}
              onMesAnterior={irParaMesAnterior}
              onProximoMes={irParaProximoMes}
              corSelecionado="#3D4E7C"
              formatoLabel="curto"
            />
          )}

          <ButtonRow>
            <ButtonHalf onPress={handleVoltar}>
              <ButtonText>VOLTAR</ButtonText>
            </ButtonHalf>
            <ButtonHalf onPress={handleBuscar}>
              <ButtonText>BUSCAR</ButtonText>
            </ButtonHalf>
          </ButtonRow>

          <ResultsList>
            {resultados === null ? null : resultados.length === 0 ? (
              <EmptyText>Nenhuma viagem encontrada nesse período.</EmptyText>
            ) : (
              resultados.map((viagem) => (
                <TripItem key={viagem.id} onPress={() => handleAbrirViagem(viagem)}>
                  <TripRoute>
                    {viagem.origem} → {viagem.destino}
                  </TripRoute>
                  <TripRight>
                    <TripDate>{viagem.data}</TripDate>
                    <Ionicons name="chevron-forward" size={18} color="#1C1C1E" />
                  </TripRight>
                </TripItem>
              ))
            )}
          </ResultsList>
        </Form>
      </Content>
    </Container>
  );
}