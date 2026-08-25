import React, { useState, useEffect } from 'react';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { listarEmpresas } from '../../services/empresaService';
import ScreenHeader from '../../components/home/header/Header';
import CompanyListItem from '../../components/companyLista/CompanyLista';
import { Container, Content, SectionTitle } from './homeAdministradorStyle';

export default function HomeAdministrador() {
  const navigation = useNavigation();
  const router = useRouter();

  const [empresas, setEmpresas] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    setCarregando(true);
    listarEmpresas()
      .then(setEmpresas)
      .finally(() => setCarregando(false));
  }, []);

  function handleAbrirEmpresa(empresa) {
    router.push({
      pathname: '/drawer/informacoes-empresa',
      params: { cnpj: empresa.cnpj },
    });
  }

  return (
    <Container>
      <ScreenHeader
        title="Página inicial"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />

      <Content>
        <SectionTitle>Lista de empresas</SectionTitle>

        {!carregando &&
          empresas.map((empresa) => (
            <CompanyListItem
              key={empresa.id}
              empresa={empresa}
              onPress={() => handleAbrirEmpresa(empresa)}
            />
          ))}
      </Content>
    </Container>
  );
}