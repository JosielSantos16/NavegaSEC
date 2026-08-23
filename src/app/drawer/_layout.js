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
      </Drawer>
    </GestureHandlerRootView>
  );
}
