import { render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './App';

vi.mock('axios');
vi.mock('cookies', () => ({ cookies: { get: vi.fn(() => null), set: vi.fn() } }));

const mockedAxios = vi.mocked(axios);

test('renders brand heading', async () => {
  mockedAxios.get.mockResolvedValue({ data: [] });
  render(<App />);
  expect(await screen.findByText('Fazz Tools')).toBeInTheDocument();
});
