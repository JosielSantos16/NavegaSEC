import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import {
  Item,
  Icon,
  IconText,
  Info,
  NameRow,
  Name,
  City,
  Description,
  SearchButton,
} from './companyListaStyle';

export default function CompanyListItem({ empresa, onPress }) {
  return (
    <Item>
      <Icon>
        <IconText>{empresa.emoji}</IconText>
      </Icon>
      <Info>
        <NameRow>
          <Name>{empresa.nome}</Name>
          <City>{empresa.cidade}</City>
        </NameRow>
        <Description>{empresa.descricao}</Description>
      </Info>
      <SearchButton onPress={onPress}>
        <Ionicons name="search" size={18} color="#1C1C1E" />
      </SearchButton>
    </Item>
  );
}