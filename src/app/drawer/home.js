import { useAuth } from '../../contexts/AutoContext';
import HomeCliente from '../../pages/homeCliente/HomeCliente';
import HomeAtendente from '../../pages/homeAtendente/HomeAtendente';
import HomeAdministrador from '../../pages/homeAdministrador/HomeAdministrador';

export default function HomeRoute() {
  const { usuario } = useAuth();

  if (usuario?.tipo === 'atendente') {
    return <HomeAtendente />;
  }

  if (usuario?.tipo === 'administrador') {
    return <HomeAdministrador />;
  }

  return <HomeCliente />;
}