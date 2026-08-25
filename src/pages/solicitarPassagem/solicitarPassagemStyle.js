import styled from 'styled-components/native';

export const NAVY = '#3D4E7C';
export const HEADER_BLUE = '#8FA0BF';
export const GREEN = '#3FAE5C';
export const AVAILABLE_GRAY = '#B9C4D6';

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

export const Form = styled.View`
  padding-horizontal: 20px;
  padding-top: 20px;
  padding-bottom: 32px;
`;

export const InputWrapper = styled.View`
  background-color: #ffffff;
  border-radius: 10px;
  border-width: 1px;
  border-color: #d9dce1;
  padding-horizontal: 16px;
  justify-content: center;
  height: 52px;
  margin-bottom: 14px;
`;

export const Input = styled.TextInput.attrs({
  placeholderTextColor: '#9AA0A6',
})`
  font-size: 15px;
  color: #1c1c1e;
`;

export const DateFieldWrapper = styled.TouchableOpacity`
  background-color: #ffffff;
  border-radius: 10px;
  border-width: 1px;
  border-color: #d9dce1;
  padding-horizontal: 16px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  height: 52px;
  margin-bottom: 14px;
`;

export const DateFieldText = styled.Text`
  font-size: 15px;
  color: ${(props) => (props.hasValue ? '#1C1C1E' : '#9AA0A6')};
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