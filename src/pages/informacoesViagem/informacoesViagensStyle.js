import styled from 'styled-components/native';

export const NAVY = '#3D4E7C';
export const HEADER_BLUE = '#8FA0BF';
export const CARD_BG = '#B9C4D6';

export const Container = styled.View`
  flex: 1;
  background-color: #ffffff;
`;

export const HeaderBar = styled.View`
  background-color: ${HEADER_BLUE};
  padding-top: 60px;
  padding-bottom: 24px;
  padding-horizontal: 20px;
`;

export const HeaderTitle = styled.Text`
  font-size: 26px;
  font-weight: 700;
  color: #ffffff;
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

export const Card = styled.View`
  background-color: ${CARD_BG};
  border-radius: 12px;
  overflow: hidden;
`;

export const CardHeader = styled.View`
  background-color: ${NAVY};
  padding-vertical: 16px;
  padding-horizontal: 18px;
`;

export const CardHeaderText = styled.Text`
  font-size: 17px;
  font-weight: 700;
  color: #ffffff;
`;

export const CardBody = styled.View`
  padding-horizontal: 18px;
  padding-top: 16px;
  padding-bottom: 20px;
`;

export const InfoRow = styled.Text`
  font-size: 15px;
  color: #1c1c1e;
  margin-bottom: 14px;
`;

export const InfoLabel = styled.Text`
  font-weight: 700;
`;

export const ButtonRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-top: 28px;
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