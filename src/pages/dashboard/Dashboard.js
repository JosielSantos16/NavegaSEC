import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import {
  Container,
  HeaderBar,
  HeaderTitle,
  MenuButton,
  Content,
  Body,
  Subtitle,
  AccordionSection,
  AccordionHeader,
  AccordionHeaderText,
  AccordionContent,
  MonthNavRow,
  MonthNavLabel,
  MonthArrow,
  ChartWrapper,
  BarColumn,
  Bar,
  BarLabel,
} from './dashboardStyle';

const MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

const ALTURA_MAX_BARRA = 130;

const DADOS_MENSAL_MOCK = [
  { label: '03/02', valor: 78 },
  { label: '06/02', valor: 62 },
  { label: '10/02', valor: 70 },
  { label: '13/02', valor: 28 },
  { label: '17/02', valor: 32 },
  { label: '20/02', valor: 25 },
  { label: '24/02', valor: 38 },
  { label: '27/02', valor: 50 },
];

const DADOS_SEMANAL_MOCK = [
  { label: 'Seg', valor: 40 },
  { label: 'Ter', valor: 55 },
  { label: 'Qua', valor: 30 },
  { label: 'Qui', valor: 65 },
  { label: 'Sex', valor: 80 },
  { label: 'Sáb', valor: 45 },
  { label: 'Dom', valor: 20 },
];

function BarChart({ dados }) {
  const valorMaximo = Math.max(...dados.map((d) => d.valor));

  return (
    <ChartWrapper>
      {dados.map((item) => (
        <BarColumn key={item.label}>
          <Bar
            active
            height={(item.valor / valorMaximo) * ALTURA_MAX_BARRA}
          />
          <BarLabel>{item.label}</BarLabel>
        </BarColumn>
      ))}
    </ChartWrapper>
  );
}

export default function Dashboard() {
  const navigation = useNavigation();

  const [secaoAberta, setSecaoAberta] = useState('mensal');
  const [mesAtual, setMesAtual] = useState(1); 
  const [anoAtual, setAnoAtual] = useState(2025);

  function alternarSecao(secao) {
    setSecaoAberta(secaoAberta === secao ? null : secao);
  }

  function irParaMesAnterior() {
    if (mesAtual === 0) {
      setMesAtual(11);
      setAnoAtual((a) => a - 1);
    } else {
      setMesAtual((m) => m - 1);
    }
  }

  function irParaProximoMes() {
    if (mesAtual === 11) {
      setMesAtual(0);
      setAnoAtual((a) => a + 1);
    } else {
      setMesAtual((m) => m + 1);
    }
  }

  return (
    <Container>
      <HeaderBar>
        <HeaderTitle>Dashboard</HeaderTitle>
        <MenuButton onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Ionicons name="menu" size={28} color="#ffffff" />
        </MenuButton>
      </HeaderBar>

      <Content>
        <Body>
          <Subtitle>Quantidade de passageiros</Subtitle>

          <AccordionSection>
            <AccordionHeader onPress={() => alternarSecao('semanal')}>
              <AccordionHeaderText>SEMANAL</AccordionHeaderText>
              <Ionicons
                name={secaoAberta === 'semanal' ? 'chevron-up' : 'chevron-down'}
                size={18}
                color="#9AA0A6"
              />
            </AccordionHeader>

            {secaoAberta === 'semanal' && (
              <AccordionContent>
                <BarChart dados={DADOS_SEMANAL_MOCK} />
              </AccordionContent>
            )}
          </AccordionSection>

          <AccordionSection>
            <AccordionHeader onPress={() => alternarSecao('mensal')}>
              <AccordionHeaderText>MENSAL</AccordionHeaderText>
              <Ionicons
                name={secaoAberta === 'mensal' ? 'chevron-up' : 'chevron-down'}
                size={18}
                color="#9AA0A6"
              />
            </AccordionHeader>

            {secaoAberta === 'mensal' && (
              <AccordionContent>
                <MonthNavRow>
                  <MonthNavLabel>
                    {MESES[mesAtual]} de {anoAtual}
                  </MonthNavLabel>
                  <MonthArrow onPress={irParaMesAnterior}>
                    <Ionicons name="chevron-back" size={18} color="#1C1C1E" />
                  </MonthArrow>
                  <MonthArrow onPress={irParaProximoMes}>
                    <Ionicons name="chevron-forward" size={18} color="#1C1C1E" />
                  </MonthArrow>
                </MonthNavRow>

                <BarChart dados={DADOS_MENSAL_MOCK} />
              </AccordionContent>
            )}
          </AccordionSection>
        </Body>
      </Content>
    </Container>
  );
}