import styled from 'styled-components/native';

export const NAVY = '#3D4E7C';
export const CARD_BG = '#B9C4D6';

export const Container = styled.View`
  flex: 1;
  background-color: #ffffff;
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
  font-size: 18px;
  font-weight: 700;
  color: #1c1c1e;
  margin-bottom: 16px;
`;

export const SearchRow = styled.View`
  flex-direction: row;
  margin-bottom: 20px;
`;

export const InputWrapper = styled.View`
  flex: 1;
  background-color: #ffffff;
  border-radius: 10px;
  border-width: 1px;
  border-color: #d9dce1;
  padding-horizontal: 16px;
  justify-content: center;
  height: 52px;
  margin-right: 10px;
`;

export const Input = styled.TextInput.attrs({
  placeholderTextColor: '#9AA0A6',
})`
  font-size: 15px;
  color: #1c1c1e;
`;

export const SearchButton = styled.TouchableOpacity`
  background-color: ${NAVY};
  border-radius: 10px;
  height: 52px;
  padding-horizontal: 20px;
  align-items: center;
  justify-content: center;
`;

export const SearchButtonText = styled.Text`
  color: #ffffff;
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.5px;
`;

export const ResultCard = styled.View`
  background-color: ${CARD_BG};
  border-radius: 12px;
  overflow: hidden;
`;

export const ResultHeader = styled.View`
  padding-horizontal: 18px;
  padding-vertical: 14px;
`;

export const ResultHeaderText = styled.Text`
  font-size: 16px;
  font-weight: 700;
  color: #1c1c1e;
`;

export const ResultBody = styled.View`
  background-color: #ffffff;
  padding-horizontal: 18px;
  padding-top: 14px;
  padding-bottom: 18px;
`;

export const InfoRow = styled.Text`
  font-size: 14px;
  color: #1c1c1e;
  margin-bottom: 8px;
`;

export const InfoLabel = styled.Text`
  font-weight: 700;
`;

export const VerMaisButton = styled.TouchableOpacity`
  background-color: ${NAVY};
  border-radius: 10px;
  height: 48px;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  margin-top: 20px;
  align-self: flex-end;
  padding-horizontal: 20px;
`;

export const VerMaisText = styled.Text`
  color: #ffffff;
  font-weight: 700;
  font-size: 14px;
  margin-right: 4px;
`;

export const EmptyText = styled.Text`
  font-size: 14px;
  color: #9aa0a6;
  text-align: center;
  margin-top: 12px;
`;