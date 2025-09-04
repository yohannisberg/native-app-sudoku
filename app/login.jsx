import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

const Login = () => {
  return (
    <View style={styles.container}>
      <Text>login</Text>
      <Link href="/" style={{backgroundColor:'#fff', padding:15}}>Home Page</Link>
    </View>
  )
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'teal'
  },
})