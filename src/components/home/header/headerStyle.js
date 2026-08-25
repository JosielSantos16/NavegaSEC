import styled from 'styled-components/native';

export const HEADER_BLUE = '#8FA0BF';

export const Bar = styled.View`
  background-color: ${HEADER_BLUE};
  padding-top: 60px;
  padding-bottom: 24px;
  padding-horizontal: 20px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const Title = styled.Text`
  font-size: ${(props) => (props.large ? '28px' : '24px')};
  font-weight: 700;
  color: #ffffff;
`;

export const MenuButton = styled.TouchableOpacity`
  padding: 4px;
`;