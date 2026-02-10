import React from 'react';
import { render } from '@testing-library/react-native';
import HomeScreen from '../screens/HomeScreen';

test('Home screen renders', () => {
  render(<HomeScreen />);
});
