import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Item, Route, Right, Date } from './linhasStyle';

export default function TripListItem({ viagem, onPress }) {
  return (
    <Item onPress={onPress}>
      <Route>
        {viagem.origem} → {viagem.destino}
      </Route>
      <Right>
        <Date>{viagem.data}</Date>
        <Ionicons name="chevron-forward" size={18} color="#1C1C1E" />
      </Right>
    </Item>
  );
}