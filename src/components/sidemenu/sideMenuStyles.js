import styled from 'styled-components/native';

export const NAVY = '#3D4E7C';
export const LIGHT_BLUE = '#B9C4D6';

export const Container = styled.View`
  flex: 1;
  background-color: #ffffff;
  padding-top: 60px;
  padding-horizontal: 16px;
  justify-content: space-between;
`;

export const MenuList = styled.View``;

export const MenuItem = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background-color: ${(props) => (props.active ? NAVY : LIGHT_BLUE)};
  border-radius: 10px;
  padding-horizontal: 18px;
  height: 52px;
  margin-bottom: 14px;
`;

export const MenuItemText = styled.Text`
  font-size: 16px;
  font-weight: 700;
  color: ${(props) => (props.active ? '#ffffff' : '#1c1c1e')};
`;

export const LogoutButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background-color: ${LIGHT_BLUE};
  border-radius: 10px;
  padding-horizontal: 18px;
  height: 52px;
  margin-bottom: 24px;
`;

export const LogoutText = styled.Text`
  font-size: 16px;
  font-weight: 700;
  color: #1c1c1e;
`;
