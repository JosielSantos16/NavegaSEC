import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Bar, Title, MenuButton } from './headerStyle';

export default function ScreenHeader({ title, onMenuPress, large = false, showMenu = true }) {
  return (
    <Bar>
      <Title large={large}>{title}</Title>
      {showMenu && (
        <MenuButton onPress={onMenuPress}>
          <Ionicons name="menu" size={28} color="#ffffff" />
        </MenuButton>
      )}
    </Bar>
  );
}