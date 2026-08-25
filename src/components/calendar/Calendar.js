import React, { useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import {
  Wrapper,
  Header,
  MonthArrow,
  MonthLabel,
  WeekDaysRow,
  WeekDayCell,
  WeekDayText,
  WeekRow,
  DayCell,
  DayCircle,
  DayText,
} from './calendarStyles';

const MESES_LONGO = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

const MESES_CURTO = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
  'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez',
];

const DIAS_SEMANA = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];

function gerarGradeDoMes(ano, mes) {
  const primeiroDia = new Date(ano, mes, 1);
  const ultimoDia = new Date(ano, mes + 1, 0);
  const diaDaSemanaInicio = primeiroDia.getDay(); 
  const totalDias = ultimoDia.getDate();

  const dias = [];
  for (let i = 0; i < diaDaSemanaInicio; i++) dias.push(null);
  for (let d = 1; d <= totalDias; d++) dias.push(d);
  while (dias.length % 7 !== 0) dias.push(null);

  const semanas = [];
  for (let i = 0; i < dias.length; i += 7) {
    semanas.push(dias.slice(i, i + 7));
  }
  return semanas;
}

export default function Calendar({
  mes,
  ano,
  diasSelecionados = [],
  diasDisponiveis = [],
  onSelecionarDia,
  onMesAnterior,
  onProximoMes,
  corSelecionado = '#3D4E7C',
  formatoLabel = 'longo',
}) {
  const semanas = useMemo(() => gerarGradeDoMes(ano, mes), [ano, mes]);

  const label =
    formatoLabel === 'curto'
      ? `${MESES_CURTO[mes]} ${ano}`
      : `${MESES_LONGO[mes]} de ${ano}`;

  return (
    <Wrapper>
      <Header>
        <MonthArrow onPress={onMesAnterior}>
          <Ionicons name="chevron-back" size={18} color="#1C1C1E" />
        </MonthArrow>
        <MonthLabel>{label}</MonthLabel>
        <MonthArrow onPress={onProximoMes}>
          <Ionicons name="chevron-forward" size={18} color="#1C1C1E" />
        </MonthArrow>
      </Header>

      <WeekDaysRow>
        {DIAS_SEMANA.map((dia) => (
          <WeekDayCell key={dia}>
            <WeekDayText>{dia}</WeekDayText>
          </WeekDayCell>
        ))}
      </WeekDaysRow>

      {semanas.map((semana, index) => (
        <WeekRow key={index}>
          {semana.map((dia, i) => {
            if (dia === null) return <DayCell key={i} />;

            const disponivel = diasDisponiveis.includes(dia);
            const selecionado = diasSelecionados.includes(dia);

            return (
              <DayCell key={i}>
                <DayCircle
                  available={disponivel}
                  selected={selecionado}
                  selectedColor={corSelecionado}
                  onPress={() => onSelecionarDia?.(dia)}
                >
                  <DayText selected={selecionado}>{dia}</DayText>
                </DayCircle>
              </DayCell>
            );
          })}
        </WeekRow>
      ))}
    </Wrapper>
  );
}