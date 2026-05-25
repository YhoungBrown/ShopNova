import { useNavigation } from '@react-navigation/core';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationProp } from '../../../navigation/StackNavigation';
import AuthFormInput from '../components/molecules/AuthFormInput';

const SignUpScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');

  const { top, right, left, bottom } = useSafeAreaInsets();

  const handleSignUP = () => {};

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: top,
          paddingRight: right,
          paddingLeft: left,
          paddingBottom: bottom,
        },
      ]}
    >
      <View style={styles.topSection}>
        <Text style={styles.title}>{'Welcome to ShopNova 👋'}</Text>

        <Text style={styles.subtitle}>{'Create your Account'}</Text>
      </View>

      <View style={styles.formContainer}>
        <AuthFormInput
          formType="register"
          name={name}
          setName={setName}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSignUP}>
        <Text style={styles.buttonText}>{'Login'}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('LoginScreen')}
        style={styles.bottomSection}
      >
        <Text style={styles.bottomText}>
          Go back to <Text style={styles.loginText}>LogIn</Text> Screen
        </Text>
        <Text style={styles.bottomText}>
          Go back to <Text style={styles.loginText}>Testing Out</Text> Screen
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  topSection: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#CBD5E1',
  },
  formContainer: {
    backgroundColor: '#1E293B',
    padding: 24,
    borderRadius: 20,
  },

  button: {
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  bottomSection: {
    marginTop: 30,
    alignItems: 'center',
  },

  bottomText: {
    color: '#CBD5E1',
    fontSize: 14,
  },

  loginText: {
    color: '#60A5FA',
    fontWeight: '700',
  },
});
