import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders image search input', () => {
  const { getByText } = render(<App />);
  expect(getByText(/Image Search/i)).toBeInTheDocument();
});
