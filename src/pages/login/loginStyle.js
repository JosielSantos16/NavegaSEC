import styled from 'styled-components/native';

export const NAVY = '#3D4E7C';

export const ScrollContainer = styled.ScrollView.attrs({
  contentContainerStyle: { flexGrow: 1 },
  keyboardShouldPersistTaps: 'handled',
})`
  flex: 1;
  background-color: #ffffff;
`;

export const Header = styled.Image`
  width: 100%;
  height: 320px;
`;

export const Form = styled.View`
  padding-horizontal: 24px;
  padding-top: 28px;
  padding-bottom: 40px;
`;

export const Title = styled.Text`
  font-size: 26px;
  font-weight: 700;
  color: #1c1c1e;
  text-align: center;
`;

export const Subtitle = styled.Text`
  font-size: 14px;
  color: #6b6b6b;
  text-align: center;
  margin-top: 6px;
  margin-bottom: 28px;
`;

export const InputWrapper = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: #f2f3f5;
  border-radius: 10px;
  padding-horizontal: 16px;
  margin-bottom: 16px;
  height: 52px;
`;

export const Input = styled.TextInput.attrs({
  placeholderTextColor: '#9AA0A6',
})`
  flex: 1;
  font-size: 15px;
  color: #1c1c1e;
`;

export const IconButton = styled.TouchableOpacity`
  margin-left: 8px;
`;

export const Button = styled.TouchableOpacity`
  background-color: ${NAVY};
  border-radius: 10px;
  height: 52px;
  align-items: center;
  justify-content: center;
  margin-top: 8px;
`;

export const ButtonText = styled.Text`
  color: #ffffff;
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.5px;
`;

export const Footer = styled.View`
  margin-top: 24px;
  align-items: center;
`;

export const FooterText = styled.Text`
  font-size: 13px;
  color: #1c1c1e;
`;

export const FooterLink = styled.Text`
  font-size: 13px;
  color: #3d6bff;
  font-weight: 600;
  margin-top: 2px;
`;