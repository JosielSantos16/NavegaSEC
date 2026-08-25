import React, { useState, useEffect } from 'react';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AutoContext';
import { buscarUltimasViagens } from '../../services/viagensService';
import ScreenHeader from '../../components/home/header/Header';
import TripListItem from '../../components/home/linhas/Linhas';
import { Container, Content, SectionTitle } from './homeClienteStyle';

export default function HomeCliente() {
  const navigation = useNavigation();
  const router = useRouter();
  const { usuario } = useAuth();

  const [viagens, setViagens] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (!usuario) return;

    setCarregando(true);
    buscarUltimasViagens(usuario.id)
      .then(setViagens)
      .finally(() => setCarregando(false));
  }, [usuario]);

  function handleAbrirViagem(viagem) {
    router.push({
      pathname: '/drawer/informacoes-viagem',
      params: viagem,
    });
  }

  return (
    <Container>
      <ScreenHeader
        title="Página inicial"
        large
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />

      <Content>
        <SectionTitle>Últimas viagens.</SectionTitle>

        {!carregando &&
          viagens.map((viagem) => (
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