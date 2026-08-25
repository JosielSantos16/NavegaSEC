import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AutoContext';
import {
  Container,
  MenuList,
  MenuItem,
  MenuItemText,
  LogoutButton,
  LogoutText,
} from './sideMenuStyles';

const MENU_ITEMS_CLIENTE = [
  { label: 'Página inicial', name: 'home' },
  { label: 'Solicitar passagem', name: 'solicitar-passagem' },
  { label: 'Buscar viagens', name: 'buscar-viagens' },
];

const MENU_ITEMS_ATENDENTE = [
  { label: 'Página inicial', name: 'home' },
  { label: 'Confirmar passageiro', name: 'confirmacao' },
  { label: 'Dashboard', name: 'dashboard' },
  { label: 'Buscar viagens', name: 'buscar-viagens' },
  { label: 'Buscar passageiro', name: 'confirmacao' },
];

const MENU_ITEMS_ADMINISTRADOR = [
  { label: 'Página inicial', name: 'home' },
  { label: 'Buscar empresa', name: 'buscar-empresa' },
  { label: 'Buscar passageiro', name: 'passageiro-admin' },
];

function menuPorTipo(tipo) {
  if (tipo === 'atendente') return MENU_ITEMS_ATENDENTE;
  if (tipo === 'administrador') return MENU_ITEMS_ADMINISTRADOR;
  return MENU_ITEMS_CLIENTE;
}

export default function SideMenu({ navigation, state }) {
  const { usuario } = useAuth();
  const activeRouteName = state?.routeNames?.[state.index];

  const menuItems = menuPorTipo(usuario?.tipo);

  function handleDeslogar() {
    navigation.closeDrawer();
    navigation.getParent()?.reset({
      index: 0,
      routes: [{ name: 'index' }],
    });
  }

  return (
    <Container>
      <MenuList>
        {menuItems.map((item) => {
          const active = activeRouteName === item.name;
          return (
            <MenuItem
              key={item.label}
              active={active}
              onPress={() => navigation.navigate(item.name)}
            >
              <MenuItemText active={active}>{item.label}</MenuItemText>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={active ? '#ffffff' : '#1C1C1E'}
              />
            </MenuItem>
          );
        })}
      </MenuList>

      <LogoutButton onPress={handleDeslogar}>
        <LogoutText>Deslogar</LogoutText>
        <Ionicons name="log-out-outline" size={20} color="#1C1C1E" />
      </LogoutButton>
    </Container>
  );
}