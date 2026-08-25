import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import {
  Container,
  HeaderBar,
  HeaderTitle,
  MenuButton,
  Content,
  Body,
  Subtitle,
  SearchRow,
  CpfInputWrapper,
  Input,
  SearchButton,
  SearchButtonText,
  ResultCard,
  ResultHeader,
  ResultRoute,
  ResultTime,
  ResultBody,
  PassengerName,
  InfoRow,
  InfoLabel,
  ButtonStack,
  ButtonFull,
  ButtonText,
  EmptyText,
} from './confirmacaoStyle';

const PASSAGEIRO_MOCK = {
  nome: 'Nattan da Silva Lobato',
  origem: 'Oriximiná',
  destino: 'Santarém',
  data: '03/02/2025',
  hora: '21:00',
  embarcacao: 'FERRY BOAT OGP III',
};

export default function Confirmacao() {
  const navigation = useNavigation();

  const [cpf, setCpf] = useState('');
  const [resultado, setResultado] = useState(null); 
  const [buscou, setBuscou] = useState(false);

  function handleBuscar() {
    if (cpf.trim().length === 0) return;
    setBuscou(true);
    setResultado(PASSAGEIRO_MOCK);
  }

  function handleConfirmarEmbarque() {
    console.log('Embarque confirmado para CPF:', cpf);
  }

  function handleCancelar() {
    setCpf('');
    setResultado(null);
    setBuscou(false);
  }

  return (
    <Container>
      <HeaderBar>
        <HeaderTitle>Confirmação</HeaderTitle>
        <MenuButton onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Ionicons name="menu" size={28} color="#ffffff" />
        </MenuButton>
      </HeaderBar>

      <Content>
        <Body>
          <Subtitle>Insira o CPF do passageiro</Subtitle>

          <SearchRow>
            <CpfInputWrapper>
              <Input
                placeholder="000.000.000-00"
                value={cpf}
                onChangeText={setCpf}
                keyboardType="numeric"
              />
            </CpfInputWrapper>
            <SearchButton onPress={handleBuscar}>
              <SearchButtonText>BUSCAR</SearchButtonText>
            </SearchButton>
          </SearchRow>

          {buscou && !resultado && (
            <EmptyText>Nenhum passageiro encontrado com esse CPF.</EmptyText>
          )}

          {resultado && (
            <>
              <ResultCard>
                <ResultHeader>
                  <ResultRoute>
                    {resultado.origem} - {resultado.destino}
                  </ResultRoute>
                  <ResultTime>{resultado.hora}</ResultTime>
                </ResultHeader>

                <ResultBody>
                  <PassengerName>{resultado.nome}</PassengerName>

                  <InfoRow>
                    <InfoLabel>Origem: </InfoLabel>
                    {resultado.origem}
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Destino: </InfoLabel>
                    {resultado.destino}
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Data: </InfoLabel>
                    {resultado.data}
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Hora: </InfoLabel>
                    {resultado.hora}
                  </InfoRow>
                  <InfoRow>
                    <InfoLabel>Embarcação: </InfoLabel>
                    {resultado.embarcacao}
                  </InfoRow>
                </ResultBody>
              </ResultCard>

              <ButtonStack>
                <ButtonFull onPress={handleConfirmarEmbarque}>
                  <ButtonText>CONFIRMAR EMBARQUE</ButtonText>
                </ButtonFull>
                <ButtonFull onPress={handleCancelar}>
                  <ButtonText>CANCELAR</ButtonText>
                </ButtonFull>
              </ButtonStack>
            </>
          )}
        </Body>
      </Content>
    </Container>
  );
}