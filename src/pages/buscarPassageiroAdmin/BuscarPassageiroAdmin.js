import React, { useState } from 'react';
import { buscarPassageiroPorCpf } from '../../services/empresaService';
import ScreenHeader from '../../components/home/header/Header';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import {
  Container,
  Content,
  Body,
  Subtitle,
  SearchRow,
  InputWrapper,
  Input,
  SearchButton,
  SearchButtonText,
  ResultCard,
  ResultHeader,
  ResultHeaderText,
  ResultBody,
  InfoRow,
  InfoLabel,
  EmptyText,
} from './buscarPassageiroAdminStyle';

export default function BuscarPassageiroAdmin() {
  const navigation = useNavigation();

  const [cpf, setCpf] = useState('');
  const [resultado, setResultado] = useState(null);
  const [buscou, setBuscou] = useState(false);

  function handleBuscar() {
    if (cpf.trim().length === 0) return;
    setBuscou(true);
    buscarPassageiroPorCpf(cpf).then(setResultado);
  }

  return (
    <Container>
      <ScreenHeader
        title="Passageiro"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />

      <Content>
        <Body>
          <Subtitle>Insira o CPF do passageiro</Subtitle>

          <SearchRow>
            <InputWrapper>
              <Input
                placeholder="000.000.000-00"
                value={cpf}
                onChangeText={setCpf}
                keyboardType="numeric"
              />
            </InputWrapper>
            <SearchButton onPress={handleBuscar}>
              <SearchButtonText>BUSCAR</SearchButtonText>
            </SearchButton>
          </SearchRow>

          {buscou && !resultado && (
            <EmptyText>Nenhum passageiro encontrado com esse CPF.</EmptyText>
          )}

          {resultado && (
            <ResultCard>
              <ResultHeader>
                <ResultHeaderText>{resultado.nome}</ResultHeaderText>
              </ResultHeader>

              <ResultBody>
                <InfoRow>
                  <InfoLabel>Naturalidade: </InfoLabel>
                  {resultado.naturalidade}
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Data de Nascimento: </InfoLabel>
                  {resultado.dataNascimento}
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Sexo: </InfoLabel>
                  {resultado.sexo}
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Endereço: </InfoLabel>
                  {resultado.endereco}
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Número: </InfoLabel>
                  {resultado.numero}
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Bairro: </InfoLabel>
                  {resultado.bairro}
                </InfoRow>
                <InfoRow>
                  <InfoLabel>E-mail: </InfoLabel>
                  {resultado.email}
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Telefone: </InfoLabel>
                  {resultado.telefone}
                </InfoRow>
              </ResultBody>
            </ResultCard>
          )}
        </Body>
      </Content>
    </Container>
  );
}