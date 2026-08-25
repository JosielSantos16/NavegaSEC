import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { buscarEmpresaPorCnpj } from '../../services/empresaService';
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
  VerMaisButton,
  VerMaisText,
  EmptyText,
} from './buscarEmpresaStyle';

export default function BuscarEmpresa() {
  const navigation = useNavigation();
  const router = useRouter();

  const [cnpj, setCnpj] = useState('');
  const [resultado, setResultado] = useState(null);
  const [buscou, setBuscou] = useState(false);

  function handleBuscar() {
    if (cnpj.trim().length === 0) return;
    setBuscou(true);
    buscarEmpresaPorCnpj(cnpj).then(setResultado);
  }

  function handleVerMais() {
    if (!resultado) return;

    router.push({
      pathname: '/drawer/informacoes-empresa',
      params: { cnpj: resultado.cnpj },
    });
  }

  return (
    <Container>
      <ScreenHeader
        title="Buscar Empresa"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />

      <Content>
        <Body>
          <Subtitle>Insira o CNPJ da empresa</Subtitle>

          <SearchRow>
            <InputWrapper>
              <Input
                placeholder="00.000.000/0000-00"
                value={cnpj}
                onChangeText={setCnpj}
                keyboardType="numeric"
              />
            </InputWrapper>
            <SearchButton onPress={handleBuscar}>
              <SearchButtonText>BUSCAR</SearchButtonText>
            </SearchButton>
          </SearchRow>

          {buscou && !resultado && (
            <EmptyText>Nenhuma empresa encontrada com esse CNPJ.</EmptyText>
          )}

          {resultado && (
            <ResultCard>
              <ResultHeader>
                <ResultHeaderText>{resultado.nome}</ResultHeaderText>
              </ResultHeader>

              <ResultBody>
                <InfoRow>
                  <InfoLabel>CNPJ: </InfoLabel>
                  {resultado.cnpj}
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Sede: </InfoLabel>
                  {resultado.sede}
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

                <VerMaisButton onPress={handleVerMais}>
                  <VerMaisText>Ver mais</VerMaisText>
                  <Ionicons name="chevron-forward" size={16} color="#ffffff" />
                </VerMaisButton>
              </ResultBody>
            </ResultCard>
          )}
        </Body>
      </Content>
    </Container>
  );
}