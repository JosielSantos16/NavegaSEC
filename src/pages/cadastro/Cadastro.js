import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
  ScrollContainer,
  HeaderBar,
  BackButton,
  HeaderTitle,
  Form,
  Subtitle,
  Row,
  InputWrapper,
  InputWrapperHalf,
  Input,
  ButtonRow,
  ButtonHalf,
  ButtonText,
  ProgressWrapper,
  Dot,
} from './cadastroStyle';

export default function CadastroScreen() {
  const router = useRouter();

  const [nomeCompleto, setNomeCompleto] = useState('');
  const [cpf, setCpf] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [genero, setGenero] = useState('');
  const [naturalidade, setNaturalidade] = useState('');
  const [uf, setUf] = useState('');
  const [endereco, setEndereco] = useState('');
  const [numero, setNumero] = useState('');
  const [bairro, setBairro] = useState('');
  const [complemento, setComplemento] = useState('');

  function handleVoltar() {
    router.back();
  }

  function handleConfirmar() {
    router.push({
      pathname: '/cadastro-conta',
      params: {
        nomeCompleto,
        cpf,
        dataNascimento,
        genero,
        naturalidade,
        uf,
        endereco,
        numero,
        bairro,
        complemento,
      },
    });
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
        <Subtitle>Insira suas informações.</Subtitle>

        <InputWrapper>
          <Input
            placeholder="Nome completo"
            value={nomeCompleto}
            onChangeText={setNomeCompleto}
          />
        </InputWrapper>

        <InputWrapper>
          <Input
            placeholder="C.P.F."
            value={cpf}
            onChangeText={setCpf}
            keyboardType="numeric"
          />
        </InputWrapper>

        <Row>
          <InputWrapperHalf>
            <Input
              placeholder="Data de Nascimento"
              value={dataNascimento}
              onChangeText={setDataNascimento}
              keyboardType="numeric"
            />
          </InputWrapperHalf>
          <InputWrapperHalf>
            <Input
              placeholder="Gênero"
              value={genero}
              onChangeText={setGenero}
            />
          </InputWrapperHalf>
        </Row>

        <Row>
          <InputWrapperHalf>
            <Input
              placeholder="Naturalidade"
              value={naturalidade}
              onChangeText={setNaturalidade}
            />
          </InputWrapperHalf>
          <InputWrapperHalf>
            <Input
              placeholder="UF"
              value={uf}
              onChangeText={setUf}
              autoCapitalize="characters"
              maxLength={2}
            />
          </InputWrapperHalf>
        </Row>

        <InputWrapper>
          <Input
            placeholder="Endereço"
            value={endereco}
            onChangeText={setEndereco}
          />
        </InputWrapper>

        <Row>
          <InputWrapperHalf>
            <Input
              placeholder="Número"
              value={numero}
              onChangeText={setNumero}
              keyboardType="numeric"
            />
          </InputWrapperHalf>
          <InputWrapperHalf>
            <Input
              placeholder="Bairro"
              value={bairro}
              onChangeText={setBairro}
            />
          </InputWrapperHalf>
        </Row>

        <InputWrapper>
          <Input
            placeholder="Complemento"
            value={complemento}
            onChangeText={setComplemento}
          />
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
          <Dot active />
          <Dot />
        </ProgressWrapper>
      </Form>
    </ScrollContainer>
  );
}
