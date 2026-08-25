import React from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  Container,
  HeaderBar,
  HeaderTitle,
  Content,
  Body,
  Subtitle,
  Card,
  CardHeader,
  CardHeaderText,
  CardBody,
  InfoRow,
  InfoLabel,
  ButtonRow,
  ButtonHalf,
  ButtonText,
} from './informacoesViagensStyle';

export default function InformacoesViagem() {
  const router = useRouter();
  
  const {
    nomePassageiro = 'Nattan da Silva Lobato',
    idViagem = '9c1d-e1a479bf4978',
    embarcacao = 'FERRY BOAT OGP III',
    origem = 'Oriximiná',
    destino = 'Santarém',
    data = '17/01/2025',
    horarioPartida = '21:00',
    status = 'Concluída',
  } = useLocalSearchParams();

  function handleVoltar() {
    router.back();
  }

  function handleSalvar() {
    console.log('Salvar informações da viagem:', idViagem);
  }

  return (
    <Container>
      <HeaderBar>
        <HeaderTitle>Informações</HeaderTitle>
      </HeaderBar>

      <Content>
        <Body>
          <Subtitle>Informações sobre a viagem</Subtitle>

          <Card>
            <CardHeader>
              <CardHeaderText>{nomePassageiro}</CardHeaderText>
            </CardHeader>

            <CardBody>
              <InfoRow>
                <InfoLabel>ID da viagem: </InfoLabel>
                {idViagem}
              </InfoRow>
              <InfoRow>
                <InfoLabel>Embarcação: </InfoLabel>
                {embarcacao}
              </InfoRow>
              <InfoRow>
                <InfoLabel>Origem: </InfoLabel>
                {origem}
              </InfoRow>
              <InfoRow>
                <InfoLabel>Destino: </InfoLabel>
                {destino}
              </InfoRow>
              <InfoRow>
                <InfoLabel>Data: </InfoLabel>
                {data}
              </InfoRow>
              <InfoRow>
                <InfoLabel>Horário de partida: </InfoLabel>
                {horarioPartida}
              </InfoRow>
              <InfoRow>
                <InfoLabel>Status: </InfoLabel>
                {status}
              </InfoRow>
            </CardBody>
          </Card>

          <ButtonRow>
            <ButtonHalf onPress={handleVoltar}>
              <ButtonText>VOLTAR</ButtonText>
            </ButtonHalf>
            <ButtonHalf onPress={handleSalvar}>
              <ButtonText>SALVAR</ButtonText>
            </ButtonHalf>
          </ButtonRow>
        </Body>
      </Content>
    </Container>
  );
}