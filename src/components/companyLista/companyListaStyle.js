import styled from 'styled-components/native';

export const Item = styled.View`
  flex-direction: row;
  align-items: center;
  padding-horizontal: 20px;
  padding-vertical: 14px;
  border-bottom-width: 1px;
  border-bottom-color: #ececec;
`;

export const Icon = styled.View`
  width: 36px;
  height: 36px;
  border-radius: 18px;
  background-color: #f2f3f5;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
`;

export const IconText = styled.Text`
  font-size: 18px;
`;

export const Info = styled.View`
  flex: 1;
`;

export const NameRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const Name = styled.Text`
  font-size: 15px;
  font-weight: 700;
  color: #1c1c1e;
`;

export const City = styled.Text`
  font-size: 12px;
  color: #9aa0a6;
`;

export const Description = styled.Text`
  font-size: 13px;
  color: #6b6b6b;
  margin-top: 2px;
`;

export const SearchButton = styled.TouchableOpacity`
  padding: 8px;
`;