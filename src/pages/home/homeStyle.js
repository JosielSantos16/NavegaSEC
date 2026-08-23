import styled from 'styled-components/native';

export const HEADER_BLUE = '#8FA0BF';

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
  font-size: 28px;
  font-weight: 700;
  color: #ffffff;
`;

export const MenuButton = styled.TouchableOpacity`
  padding: 4px;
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
  margin-bottom: 12px;
`;

export const TripItem = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-horizontal: 20px;
  padding-vertical: 16px;
  border-bottom-width: 1px;
  border-bottom-color: #ececec;
`;

export const TripRoute = styled.Text`
  font-size: 15px;
  color: #1c1c1e;
`;

export const TripRight = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const TripDate = styled.Text`
  font-size: 14px;
  color: #1c1c1e;
  margin-right: 8px;
`;
