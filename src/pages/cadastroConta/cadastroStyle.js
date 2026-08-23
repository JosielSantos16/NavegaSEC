import styled from 'styled-components/native';

export const NAVY = '#3D4E7C';
export const HEADER_BLUE = '#8FA0BF';

export const ScrollContainer = styled.ScrollView.attrs({
  contentContainerStyle: { flexGrow: 1 },
  keyboardShouldPersistTaps: 'handled',
})`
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
`;

export const BackButton = styled.TouchableOpacity`
  padding: 4px;
  margin-right: 12px;
`;

export const HeaderTitle = styled.Text`
  font-size: 26px;
  font-weight: 700;
  color: #1c1c1e;
  letter-spacing: 0.5px;
`;

export const Form = styled.View`
  padding-horizontal: 20px;
  padding-top: 20px;
  padding-bottom: 32px;
`;

export const Subtitle = styled.Text`
  font-size: 15px;
  font-weight: 600;
  color: #1c1c1e;
  text-align: center;
  margin-bottom: 20px;
`;

export const InputWrapper = styled.View`
  background-color: #f2f3f5;
  border-radius: 10px;
  padding-horizontal: 16px;
  justify-content: center;
  height: 52px;
  margin-bottom: 14px;
  ${(props) =>
    props.row &&
    `
    flex-direction: row;
    align-items: center;
  `}
`;

export const Input = styled.TextInput.attrs({
  placeholderTextColor: '#9AA0A6',
})`
  font-size: 15px;
  color: #1c1c1e;
`;

export const IconButton = styled.TouchableOpacity`
  margin-left: 8px;
`;

export const ButtonRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-top: 10px;
`;

export const ButtonHalf = styled.TouchableOpacity`
  width: 48%;
  background-color: ${NAVY};
  border-radius: 10px;
  height: 52px;
  align-items: center;
  justify-content: center;
`;

export const ButtonText = styled.Text`
  color: #ffffff;
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.5px;
`;

export const ProgressWrapper = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-top: 24px;
`;

export const Dot = styled.View`
  width: 12px;
  height: 12px;
  border-radius: 6px;
  margin-horizontal: 6px;
  background-color: ${(props) => (props.active ? NAVY : '#D1D5DB')};
`;
