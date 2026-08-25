import styled from 'styled-components/native';

export const NAVY = '#3D4E7C';
export const HEADER_BLUE = '#8FA0BF';
export const BAR_ACTIVE = '#3D4E7C';
export const BAR_INACTIVE = '#E5E7EB';

export const Container = styled.View`
  flex: 1;
  background-color: #ffffff;
`;

export const HeaderBar = styled.View`
  background-color: ${HEADER_BLUE};
  padding-top: 60px;
  padding-bottom: 24px;
  padding-horizontal: 20px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const HeaderTitle = styled.Text`
  font-size: 24px;
  font-weight: 700;
  color: #ffffff;
`;

export const MenuButton = styled.TouchableOpacity`
  padding: 4px;
`;

export const Content = styled.ScrollView`
  flex: 1;
`;

export const Body = styled.View`
  padding-horizontal: 20px;
  padding-top: 20px;
  padding-bottom: 32px;
`;

export const Subtitle = styled.Text`
  font-size: 20px;
  font-weight: 700;
  color: #1c1c1e;
  margin-bottom: 20px;
`;

export const AccordionSection = styled.View`
  margin-bottom: 14px;
`;

export const AccordionHeader = styled.TouchableOpacity`
  background-color: #f2f3f5;
  border-radius: 10px;
  height: 52px;
  padding-horizontal: 16px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const AccordionHeaderText = styled.Text`
  font-size: 13px;
  font-weight: 700;
  color: #9aa0a6;
  letter-spacing: 0.5px;
`;

export const AccordionContent = styled.View`
  padding-top: 16px;
`;

export const MonthNavRow = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 20px;
`;

export const MonthNavLabel = styled.Text`
  font-size: 16px;
  font-weight: 700;
  color: #1c1c1e;
  flex: 1;
`;

export const MonthArrow = styled.TouchableOpacity`
  padding: 6px;
`;

export const ChartWrapper = styled.View`
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  height: 160px;
  padding-horizontal: 4px;
`;

export const BarColumn = styled.View`
  align-items: center;
  flex: 1;
`;

export const Bar = styled.View`
  width: 18px;
  border-radius: 9px;
  background-color: ${(props) => (props.active ? BAR_ACTIVE : BAR_INACTIVE)};
  height: ${(props) => props.height}px;
`;

export const BarLabel = styled.Text`
  font-size: 10px;
  color: #9aa0a6;
  margin-top: 8px;
  transform: rotate(-40deg);
  width: 40px;
`;