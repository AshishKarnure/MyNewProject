import {
  View,
  Text,
  Pressable,
  Image,
  StyleSheet,
  TextInput,
} from 'react-native';
import React, { useState } from 'react';

const LogIn = ({ navigation }) => {
  const [phone, setphone] = useState('');

  return (
    <View style={styles.container}>
      {/* <Text>LogIn</Text> */}
      <Image
        source={{
          uri: 'https://tse3.mm.bing.net/th/id/OIP.lgdmCc6UHAWc27h0o4tSbwHaHa?pid=Api&P=0&h=180',
        }}
        style={{ width: 120, height: 120 }}
      />
      <View style={styles.txtContainer}>
        <Text style={styles.welcome}>Welcome back to</Text>
        <Text style={styles.appName}>XYZ App!</Text>
        <Text style={styles.txt}>
          Lorem, ipsum dolor sit amet, {'\n'} consectetur adipisicing elit.{' '}
          {'\n'} Sint commodi.
        </Text>
      </View>

      <TextInput
        placeholder="enter phone number"
        keyboardType="phone-pad"
        value={phone}
        maxLength={10}
        onChangeText={text => setphone(text)}
        style={styles.phoneInput}
      />

      <Text style={styles.verifyText}>Verify Your Phone Number</Text>

      <Pressable
        onPress={() => navigation.navigate('CreateAcc')}
        style={styles.sendCodeBtn}
      >
        <Text style={styles.sendCodeText}> Send Code</Text>
      </Pressable>

      <Pressable
        onPress={() => navigation.navigate('CreateAcc')}
        style={styles.createAccBtn}
      >
        <Text style={styles.createAccText}>Create Account</Text>
      </Pressable>
    </View>
  );
};

export default LogIn;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 60,
    flex: 1,

    // justifyContent: 'center',
    alignItems: 'center',
  },
  welcome: {
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 10,
  },
  appName: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'blue',
    // marginHorizontal: '10%',
    textAlign: 'center',
    marginTop: 5,
    marginBottom: 5,
  },
  txtContainer: {},
  txt: {
    textAlign: 'left',
    fontWeight: 'bold',
    marginVertical: 7,
  },
  sendCodeBtn: {
    backgroundColor: 'black',
    paddingHorizontal: 50,
    paddingVertical: 10,
    borderRadius: 5,
    marginTop: 10,
    width: '100%',
  },
  sendCodeText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
  },
  createAccBtn: {
    backgroundColor: 'blue',
    paddingHorizontal: 50,
    paddingVertical: 10,
    borderRadius: 5,
    marginTop: 10,
    width: '100%',
  },
  createAccText: {
    color: 'white',
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 16,
  },
  phoneInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    marginTop: 20,
    marginBottom: 10,
  },
  verifyText: {
    color: 'blue',
    marginVertical: 6,
  },
});
