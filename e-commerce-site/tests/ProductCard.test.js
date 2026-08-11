import { render, screen } from '@testing-library/react';
import ProductCard from '../src/components/ProductCard';

test('renders product title', () => {
  render(<ProductCard product={{ title: 'Test Product', price: 100, thumbnail: '' }} />);
  expect(screen.getByText(/Test Product/i)).toBeInTheDocument();
});
