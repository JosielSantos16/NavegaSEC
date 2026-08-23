import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import {
  Container,
  MenuList,
  MenuItem,
  MenuItemText,
  LogoutButton,
  LogoutText,
} from './sideMenuStyles';

const MENU_ITEMS = [
  { label: 'Página inicial', name: 'home' },
  { label: 'Solicitar passagem', name: 'solicitar-passagem' },
  { label: 'Buscar viagens', name: 'buscar-viagens' },
];

export default function SideMenu({ navigation, state }) {
  const activeRouteName = state?.routeNames?.[state.index];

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
        {MENU_ITEMS.map((item) => {
          const active = activeRouteName === item.name;
          return (
            <MenuItem
              key={item.name}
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
