import React, { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { buscarEmpresaPorCnpj } from '../../services/empresaService';
import ScreenHeader from '../../components/home/header/Header';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import {
  Container,
  Content,
  Body,
  SectionTitle,
  InfoCard,
  InfoRow,
  InfoLabel,
  EmbarcacaoItem,
  EmbarcacaoHeader,
  EmbarcacaoHeaderText,
  EmbarcacaoBody,
  EmbarcacaoRow,
  EmptyText,
} from './informacoesEmpresaStyle';

export default function InformacoesEmpresa() {
  const navigation = useNavigation();
  const { cnpj } = useLocalSearchParams();

  const [empresa, setEmpresa] = useState(null);
  const [embarcacaoAberta, setEmbarcacaoAberta] = useState(null);

  useEffect(() => {
    buscarEmpresaPorCnpj(cnpj).then((resultado) => {
      setEmpresa(resultado);
      if (resultado?.embarcacoes?.length) {
        setEmbarcacaoAberta(resultado.embarcacoes[resultado.embarcacoes.length - 1].id);
      }
    });
  }, [cnpj]);

  function alternarEmbarcacao(id) {
    setEmbarcacaoAberta(embarcacaoAberta === id ? null : id);
  }

  if (!empresa) return null;

  return (
    <Container>
      <ScreenHeader
        title="Informações"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />

      <Content>
        <Body>
          <SectionTitle>Sobre a empresa</SectionTitle>

          <InfoCard>
            <InfoRow>
              <InfoLabel>Nome: </InfoLabel>
              {empresa.nome}
            </InfoRow>
            <InfoRow>
              <InfoLabel>CNPJ: </InfoLabel>
              {empresa.cnpj}
            </InfoRow>
            <InfoRow>
              <InfoLabel>Sede: </InfoLabel>
              {empresa.sede}
            </InfoRow>
            <InfoRow>
              <InfoLabel>Endereço: </InfoLabel>
              {empresa.endereco}
            </InfoRow>
            <InfoRow>
              <InfoLabel>Número: </InfoLabel>
              {empresa.numero}
            </InfoRow>
            <InfoRow>
              <InfoLabel>Bairro: </InfoLabel>
              {empresa.bairro}
            </InfoRow>
            <InfoRow>
              <InfoLabel>E-mail: </InfoLabel>
              {empresa.email}
            </InfoRow>
            <InfoRow>
              <InfoLabel>Telefone: </InfoLabel>
              {empresa.telefone}
            </InfoRow>
          </InfoCard>

          <SectionTitle>Embarcações</SectionTitle>

          {empresa.embarcacoes.length === 0 && (
            <EmptyText>Essa empresa ainda não tem embarcações cadastradas.</EmptyText>
          )}

          {empresa.embarcacoes.map((embarcacao) => {
            const aberta = embarcacaoAberta === embarcacao.id;
            return (
              <EmbarcacaoItem key={embarcacao.id}>
                <EmbarcacaoHeader onPress={() => alternarEmbarcacao(embarcacao.id)}>
                  <EmbarcacaoHeaderText>{embarcacao.nome}</EmbarcacaoHeaderText>
                  <Ionicons
                    name={aberta ? 'chevron-up' : 'chevron-down'}
                    size={16}
                    color="#ffffff"
                  />
                </EmbarcacaoHeader>

                {aberta && (
                  <EmbarcacaoBody>
                    <EmbarcacaoRow>
                      Capacidade máxima de passageiros: {embarcacao.capacidadePassageiros}
                    </EmbarcacaoRow>
                    <EmbarcacaoRow>
                      Quantidade de tripulantes: {embarcacao.quantidadeTripulantes}
                    </EmbarcacaoRow>
                    <EmbarcacaoRow>
                      Capacidade máxima de carga: {embarcacao.capacidadeCarga}
                    </EmbarcacaoRow>
                    <EmbarcacaoRow>Status: {embarcacao.status}</EmbarcacaoRow>
                    <EmbarcacaoRow>Última vistoria: {embarcacao.ultimaVistoria}</EmbarcacaoRow>
                  </EmbarcacaoBody>
                )}
              </EmbarcacaoItem>
            );
          })}
        </Body>
      </Content>
    </Container>
  );
}