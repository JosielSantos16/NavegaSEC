import React, { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { buscarViagensDoMes } from '../../services/viagensService';
import ScreenHeader from '../../components/home/header/Header';
import TripListItem from '../../components/home/linhas/Linhas';
import {
  Container,
  Content,
  SectionTitle,
  MonthSelectorWrapper,
  MonthSelectorButton,
  MonthSelectorText,
  MonthDropdown,
  MonthOption,
  MonthOptionText,
} from './homeStyle';

const MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

export default function HomeAtendente() {
  const navigation = useNavigation();
  const router = useRouter();

  const [mesSelecionado, setMesSelecionado] = useState(1); 
  const [dropdownAberto, setDropdownAberto] = useState(false);
  const [viagensDoMes, setViagensDoMes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    setCarregando(true);
    buscarViagensDoMes(mesSelecionado)
      .then(setViagensDoMes)
      .finally(() => setCarregando(false));
  }, [mesSelecionado]);

  function handleAbrirViagem(viagem) {
    router.push({
      pathname: '/drawer/informacoes-viagem',
      params: viagem,
    });
  }

  function handleSelecionarMes(indiceMes) {
    setMesSelecionado(indiceMes);
    setDropdownAberto(false);
  }

  return (
    <Container>
      <ScreenHeader
        title="Página inicial"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />

      <Content>
        <SectionTitle>Viagens do mês</SectionTitle>

        <MonthSelectorWrapper>
          <MonthSelectorButton onPress={() => setDropdownAberto(!dropdownAberto)}>
            <MonthSelectorText>{MESES[mesSelecionado]}</MonthSelectorText>
            <Ionicons
              name={dropdownAberto ? 'chevron-up' : 'chevron-down'}
              size={16}
              color="#1C1C1E"
            />
          </MonthSelectorButton>

          {dropdownAberto && (
            <MonthDropdown>
              {MESES.map((mes, indice) => (
                <MonthOption
                  key={mes}
                  active={indice === mesSelecionado}
                  onPress={() => handleSelecionarMes(indice)}
                >
                  <MonthOptionText active={indice === mesSelecionado}>
                    {mes}
                  </MonthOptionText>
                </MonthOption>
              ))}
            </MonthDropdown>
          )}
        </MonthSelectorWrapper>

        {!carregando &&
          viagensDoMes.map((viagem) => (
            <TripListItem
              key={viagem.id}
              viagem={viagem}
              onPress={() => handleAbrirViagem(viagem)}
            />
          ))}
      </Content>
    </Container>
  );
}