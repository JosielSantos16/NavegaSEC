import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AutoContext';
import {
  ScrollContainer,
  Header,
  Form,
  Title,
  Subtitle,
  InputWrapper,
  Input,
  IconButton,
  Button,
  ButtonText,
  Footer,
  FooterText,
  FooterLink,
} from './loginStyle';

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();
  const [loginInput, setLoginInput] = useState('');
  const [senha, setSenha] = useState('');
  const [senhaVisivel, setSenhaVisivel] = useState(false);

  async function handleEntrar() {
    console.log('Login:', loginInput, 'Senha:', senha);

    await login({
      id: '1',
      nome: 'Usuário de teste',
      tipo: 'administrador', 
    });

    router.replace('/drawer/home');
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollContainer>
        <Header
          source={require('../../assets/banner-login.png')} 
          resizeMode="cover"
        />

        <Form>
          <Title>LOGIN</Title>
          <Subtitle>Insira seu usuário e senha.</Subtitle>

          <InputWrapper>
            <Input
              placeholder="E-mail ou C.P.F."
              value={loginInput}
              onChangeText={setLoginInput}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <Ionicons name="person-outline" size={20} color="#5C6E91" />
          </InputWrapper>

          <InputWrapper>
            <Input
              placeholder="Senha"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!senhaVisivel}
            />
            <IconButton onPress={() => setSenhaVisivel(!senhaVisivel)}>
              <Ionicons
                name={senhaVisivel ? 'lock-open-outline' : 'lock-closed-outline'}
                size={20}
                color="#5C6E91"
              />
            </IconButton>
          </InputWrapper>

          <Button onPress={handleEntrar}>
            <ButtonText>ENTRAR</ButtonText>
          </Button>

          <Footer>
            <FooterText>Não possui conta?</FooterText>
            <Link href="/cadastro" asChild>
              <TouchableOpacity>
                <FooterLink>Clique aqui.</FooterLink>
              </TouchableOpacity>
            </Link>
          </Footer>
        </Form>
      </ScrollContainer>
    </KeyboardAvoidingView>
  );
}