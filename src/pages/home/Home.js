import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import {
  Container,
  HeaderBar,
  HeaderTitle,
  MenuButton,
  Content,
  SectionTitle,
  TripItem,
  TripRoute,
  TripRight,
  TripDate,
} from './homeStyle';

const ULTIMAS_VIAGENS = [
  { id: '1', origem: 'Oriximiná', destino: 'Manaus', data: '02/01/2025' },
  { id: '2', origem: 'Manaus', destino: 'Oriximiná', data: '15/01/2025' },
  { id: '3', origem: 'Oriximiná', destino: 'Santarém', data: '17/01/2025' },
  { id: '4', origem: 'Santarém', destino: 'Óbidos', data: '19/01/2025' },
  { id: '5', origem: 'Óbidos', destino: 'Santarém', data: '22/01/2025' },
  { id: '6', origem: 'Santarém', destino: 'Manaus', data: '27/01/2025' },
];

export default function Home() {
  const navigation = useNavigation();

  function handleAbrirViagem(viagem) {
    console.log('Viagem selecionada:', viagem);
  }

  return (
    <Container>
      <HeaderBar>
        <HeaderTitle>Página inicial</HeaderTitle>
        <MenuButton onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Ionicons name="menu" size={28} color="#1C1C1E" />
        </MenuButton>
      </HeaderBar>

      <Content>
        <SectionTitle>Últimas viagens.</SectionTitle>

        {ULTIMAS_VIAGENS.map((viagem) => (
          <TripItem key={viagem.id} onPress={() => handleAbrirViagem(viagem)}>
            <TripRoute>
              {viagem.origem} → {viagem.destino}
            </TripRoute>
            <TripRight>
              <TripDate>{viagem.data}</TripDate>
              <Ionicons name="chevron-forward" size={18} color="#1C1C1E" />
            </TripRight>
          </TripItem>
        ))}
      </Content>
    </Container>
  );
}