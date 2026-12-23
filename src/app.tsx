import { StyleSheet, Text, View } from 'react-native'

export function App() {
  return (
    <View style={styles.wrapper}>
      <Text>Hello, world!</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, alignItems: 'center', justifyContent: 'center' },
})
