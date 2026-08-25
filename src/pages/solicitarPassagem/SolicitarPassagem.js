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
  InputWrapper,
  Input,
  DateFieldWrapper,
  DateFieldText,
  ButtonRow,
  ButtonHalf,
  ButtonText,
} from './solicitarPassagemStyle';

const DIAS_DISPONIVEIS_MOCK = [1, 3, 6, 8, 10, 13, 15, 17, 20, 22, 24, 29, 31];

export default function SolicitarPassagem() {
  const navigation = useNavigation();
  const router = useRouter();

  const [origem, setOrigem] = useState('');
  const [destino, setDestino] = useState('');
  const [calendarioAberto, setCalendarioAberto] = useState(false);
  const [mesAtual, setMesAtual] = useState(0);
  const [anoAtual, setAnoAtual] = useState(2025);
  const [diaSelecionado, setDiaSelecionado] = useState(null);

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

  const dataFormatada = diaSelecionado
    ? `${String(diaSelecionado).padStart(2, '0')}/${String(mesAtual + 1).padStart(2, '0')}/${anoAtual}`
    : null;

  function handleVoltar() {
    router.back();
  }

  function handleConfirmar() {
    // TODO: validar campos e enviar a solicitação pro service (src/services)
    console.log('Solicitar passagem:', { origem, destino, data: dataFormatada });
  }

  return (
    <Container>
      <HeaderBar>
        <HeaderTitle>Solicitar Passagem</HeaderTitle>
        <MenuButton onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Ionicons name="menu" size={28} color="#ffffff" />
        </MenuButton>
      </HeaderBar>

      <Content>
        <Form>
          <InputWrapper>
            <Input placeholder="Origem" value={origem} onChangeText={setOrigem} />
          </InputWrapper>

          <InputWrapper>
            <Input placeholder="Destino" value={destino} onChangeText={setDestino} />
          </InputWrapper>

          <DateFieldWrapper onPress={() => setCalendarioAberto(!calendarioAberto)}>
            <DateFieldText hasValue={!!dataFormatada}>
              {dataFormatada || 'Escolher data da viagem'}
            </DateFieldText>
            <Ionicons
              name={calendarioAberto ? 'chevron-up' : 'chevron-down'}
              size={20}
              color="#5C6E91"
            />
          </DateFieldWrapper>

          {calendarioAberto && (
            <Calendar
              mes={mesAtual}
              ano={anoAtual}
              diasSelecionados={diaSelecionado ? [diaSelecionado] : []}
              diasDisponiveis={DIAS_DISPONIVEIS_MOCK}
              onSelecionarDia={setDiaSelecionado}
              onMesAnterior={irParaMesAnterior}
              onProximoMes={irParaProximoMes}
              corSelecionado="#3FAE5C"
            />
          )}

          <ButtonRow>
            <ButtonHalf onPress={handleVoltar}>
              <ButtonText>VOLTAR</ButtonText>
            </ButtonHalf>
            <ButtonHalf onPress={handleConfirmar}>
              <ButtonText>CONFIRMAR</ButtonText>
            </ButtonHalf>
          </ButtonRow>
        </Form>
      </Content>
    </Container>
  );
}