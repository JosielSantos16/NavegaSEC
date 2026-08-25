import styled from 'styled-components/native';

export const Container = styled.View`
  flex: 1;
  background-color: #ffffff;
`;

export const Content = styled.ScrollView`
  flex: 1;
`;

export const SectionTitle = styled.Text`
  font-size: 20px;
  font-weight: 700;
  color: #1c1c1e;
  text-align: center;
  margin-top: 24px;
  margin-bottom: 16px;
`;

export const MonthSelectorWrapper = styled.View`
  align-items: center;
  margin-bottom: 16px;
`;

export const MonthSelectorButton = styled.TouchableOpacity`
  background-color: #b9c4d6;
  border-radius: 8px;
  padding-horizontal: 24px;
  padding-vertical: 10px;
  flex-direction: row;
  align-items: center;
`;

export const MonthSelectorText = styled.Text`
  font-size: 15px;
  font-weight: 700;
  color: #1c1c1e;
  margin-right: 6px;
`;

export const MonthDropdown = styled.View`
  background-color: #ffffff;
  border-radius: 8px;
  border-width: 1px;
  border-color: #ececec;
  margin-top: 8px;
  padding-vertical: 4px;
  width: 160px;
`;

export const MonthOption = styled.TouchableOpacity`
  padding-vertical: 10px;
  padding-horizontal: 16px;
  background-color: ${(props) => (props.active ? '#F2F3F5' : 'transparent')};
`;

export const MonthOptionText = styled.Text`
  font-size: 14px;
  color: #1c1c1e;
  font-weight: ${(props) => (props.active ? '700' : '400')};
`;