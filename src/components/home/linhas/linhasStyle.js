import styled from 'styled-components/native';

export const Item = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-horizontal: 20px;
  padding-vertical: 16px;
  border-bottom-width: 1px;
  border-bottom-color: #ececec;
`;

export const Route = styled.Text`
  font-size: 15px;
  color: #1c1c1e;
`;

export const Right = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const Date = styled.Text`
  font-size: 14px;
  color: #1c1c1e;
  margin-right: 8px;
`;