import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext(null);

const STORAGE_KEY = '@navegasec:usuario';

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarSessaoSalva() {
      try {
        const dados = await AsyncStorage.getItem(STORAGE_KEY);
        if (dados) {
          setUsuario(JSON.parse(dados));
        }
      } catch (erro) {
        console.log('Erro ao carregar sessão salva:', erro);
      } finally {
        setCarregando(false);
      }
    }
    carregarSessaoSalva();
  }, []);

  async function login(dadosUsuario) {
    setUsuario(dadosUsuario);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(dadosUsuario));
  }

  async function logout() {
    setUsuario(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  }

  return (
    <AuthContext.Provider value={{ usuario, carregando, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth precisa ser usado dentro de um <AuthProvider>');
  }
  return context;
}