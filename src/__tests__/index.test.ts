import { AppRegistry } from 'react-native'
import '../../index'

it('registra o app na abertura', () => {
  expect(AppRegistry.getAppKeys()).toContain('main')
})
