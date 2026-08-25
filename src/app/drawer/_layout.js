import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import SideMenu from '../../components/sidemenu/SideMenu';

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        drawerContent={(props) => <SideMenu {...props} />}
        screenOptions={{
          headerShown: false,
          drawerStyle: { width: 280 },
          swipeEdgeWidth: 60,
        }}
      >
        <Drawer.Screen name="home" options={{ title: 'Página inicial' }} />
        <Drawer.Screen
          name="solicitar-passagem"
          options={{ title: 'Solicitar Passagem' }}
        />
        <Drawer.Screen name="buscar-viagens" options={{ title: 'Buscar viagens' }} />
        <Drawer.Screen
          name="informacoes-viagem"
          options={{ title: 'Informações', swipeEnabled: false }}
        />
        <Drawer.Screen name="dashboard" options={{ title: 'Dashboard' }} />
        <Drawer.Screen name="confirmacao" options={{ title: 'Confirmação' }} />
        <Drawer.Screen name="buscar-empresa" options={{ title: 'Buscar Empresa' }} />
        <Drawer.Screen
          name="informacoes-empresa"
          options={{ title: 'Informações', swipeEnabled: false }}
        />
        <Drawer.Screen name="passageiro-admin" options={{ title: 'Passageiro' }} />
      </Drawer>
    </GestureHandlerRootView>
  );
}