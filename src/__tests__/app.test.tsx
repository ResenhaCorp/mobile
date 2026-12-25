import { render, screen } from '@testing-library/react-native'
import { App } from '../app'

it('mostra o hello world', async () => {
  await render(<App />)

  expect(screen.getByText('Hello, world!')).toBeOnTheScreen()
})
