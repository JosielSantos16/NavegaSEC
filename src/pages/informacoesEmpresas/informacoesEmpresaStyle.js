import styled from 'styled-components/native';

export const NAVY = '#3D4E7C';
export const CARD_BG = '#F2F3F5';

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

export const SectionTitle = styled.Text`
  font-size: 18px;
  font-weight: 700;
  color: #1c1c1e;
  margin-bottom: 12px;
`;

export const InfoCard = styled.View`
  background-color: ${CARD_BG};
  border-radius: 12px;
  padding-horizontal: 16px;
  padding-vertical: 14px;
  margin-bottom: 24px;
`;

export const InfoRow = styled.Text`
  font-size: 13px;
  color: #1c1c1e;
  margin-bottom: 6px;
`;

export const InfoLabel = styled.Text`
  font-weight: 700;
`;

export const EmbarcacaoItem = styled.View`
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 10px;
`;

export const EmbarcacaoHeader = styled.TouchableOpacity`
  background-color: ${NAVY};
  padding-horizontal: 16px;
  padding-vertical: 12px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const EmbarcacaoHeaderText = styled.Text`
  color: #ffffff;
  font-weight: 700;
  font-size: 14px;
`;

export const EmbarcacaoBody = styled.View`
  background-color: ${CARD_BG};
  padding-horizontal: 16px;
  padding-top: 12px;
  padding-bottom: 14px;
`;

export const EmbarcacaoRow = styled.Text`
  font-size: 13px;
  color: #1c1c1e;
  margin-bottom: 6px;
`;

export const EmptyText = styled.Text`
  font-size: 13px;
  color: #9aa0a6;
`;