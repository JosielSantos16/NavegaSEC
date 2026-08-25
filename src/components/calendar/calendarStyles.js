import styled from 'styled-components/native';

export const Wrapper = styled.View`
  margin-top: 4px;
  margin-bottom: 20px;
`;

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;

export const MonthLabel = styled.Text`
  font-size: 16px;
  font-weight: 700;
  color: #1c1c1e;
  margin-horizontal: 20px;
`;

export const MonthArrow = styled.TouchableOpacity`
  padding: 6px;
`;

export const WeekDaysRow = styled.View`
  flex-direction: row;
  margin-top: 16px;
  margin-bottom: 8px;
`;

export const WeekDayCell = styled.View`
  flex: 1;
  align-items: center;
`;

export const WeekDayText = styled.Text`
  font-size: 11px;
  font-weight: 600;
  color: #9aa0a6;
  letter-spacing: 0.5px;
`;

export const WeekRow = styled.View`
  flex-direction: row;
  margin-bottom: 6px;
`;

export const DayCell = styled.View`
  flex: 1;
  align-items: center;
`;

export const DayCircle = styled.TouchableOpacity`
  width: 34px;
  height: 34px;
  border-radius: 17px;
  align-items: center;
  justify-content: center;
  background-color: ${(props) => {
    if (props.selected) return props.selectedColor;
    if (props.available) return '#B9C4D6';
    return 'transparent';
  }};
`;

export const DayText = styled.Text`
  font-size: 14px;
  color: ${(props) => (props.selected ? '#ffffff' : '#1C1C1E')};
  font-weight: ${(props) => (props.selected ? '700' : '400')};
`;