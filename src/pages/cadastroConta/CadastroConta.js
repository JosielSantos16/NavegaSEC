import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  ScrollContainer,
  HeaderBar,
  BackButton,
  HeaderTitle,
  Form,
  Subtitle,
  InputWrapper,
  Input,
  IconButton,
  ButtonRow,
  ButtonHalf,
  ButtonText,
  ProgressWrapper,
  Dot,
} from './cadastroStyle';

export default function CadastroConta() {
  const router = useRouter();
  const dadosEtapa1 = useLocalSearchParams(); 

  const [email, setEmail] = useState('');
  const [confirmarEmail, setConfirmarEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [confirmarSenhaVisivel, setConfirmarSenhaVisivel] = useState(false);

  function handleVoltar() {
    router.back();
  }

  function handleConfirmar() {
    if (email !== confirmarEmail) {
      return;
    }
    if (senha !== confirmarSenha) {
      return;
    }

    const cadastroCompleto = {
      ...dadosEtapa1,
      email,
      telefone,
      senha,
    };

    console.log('Cadastro completo:', cadastroCompleto);
    router.replace('/(drawer)/home');
  }

  return (
    <ScrollContainer>
      <HeaderBar>
        <BackButton onPress={handleVoltar}>
          <Ionicons name="chevron-back" size={26} color="#1C1C1E" />
        </BackButton>
        <HeaderTitle>CADASTRO</HeaderTitle>
      </HeaderBar>

      <Form>
        <Subtitle>Informações da conta.</Subtitle>

        <InputWrapper>
          <Input
            placeholder="E-mail"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </InputWrapper>

        <InputWrapper>
          <Input
            placeholder="Confirmar e-mail"
            value={confirmarEmail}
            onChangeText={setConfirmarEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </InputWrapper>

        <InputWrapper>
          <Input
            placeholder="Telefone"
            value={telefone}
            onChangeText={setTelefone}
            keyboardType="phone-pad"
          />
        </InputWrapper>

        <InputWrapper row>
          <Input
            style={{ flex: 1 }}
            placeholder="Senha"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry={!senhaVisivel}
          />
          <IconButton onPress={() => setSenhaVisivel(!senhaVisivel)}>
            <Ionicons
              name={senhaVisivel ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="#5C6E91"
            />
          </IconButton>
        </InputWrapper>

        <InputWrapper row>
          <Input
            style={{ flex: 1 }}
            placeholder="Confirmar senha"
            value={confirmarSenha}
            onChangeText={setConfirmarSenha}
            secureTextEntry={!confirmarSenhaVisivel}
          />
          <IconButton onPress={() => setConfirmarSenhaVisivel(!confirmarSenhaVisivel)}>
            <Ionicons
              name={confirmarSenhaVisivel ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="#5C6E91"
            />
          </IconButton>
        </InputWrapper>

        <ButtonRow>
          <ButtonHalf onPress={handleVoltar}>
            <ButtonText>VOLTAR</ButtonText>
          </ButtonHalf>
          <ButtonHalf onPress={handleConfirmar}>
            <ButtonText>CONFIRMAR</ButtonText>
          </ButtonHalf>
        </ButtonRow>

        <ProgressWrapper>
          <Dot />
          <Dot active />
        </ProgressWrapper>
      </Form>
    </ScrollContainer>
  );
}