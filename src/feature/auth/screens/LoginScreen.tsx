import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { NavigationProp } from '../../../navigation/StackNavigation';
import AuthFormInput from '../components/molecules/AuthFormInput';

const LoginScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const { top, right, left, bottom } = useSafeAreaInsets();

  const handleLogin = () => {};

  return (
    <SafeAreaView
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
        <Text style={styles.title}>{'Welcome Back 👋'}</Text>

        <Text style={styles.subtitle}>{'Continue to your Account'}</Text>
      </View>

      <View style={styles.formContainer}>
        <AuthFormInput
          formType="login"
          email={email}
          password={password}
          setEmail={setEmail}
          setPassword={setPassword}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>{'Login'}</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('SignUpScreen')}
        style={styles.bottomSection}
      >
        <Text style={styles.bottomText}>
          Don't have an account? <Text style={styles.signupText}>Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default LoginScreen;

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
  forgotText: {
    color: '#93C5FD',
    textAlign: 'center',
    marginTop: 18,
    fontSize: 14,
  },
  bottomSection: {
    marginTop: 30,
    alignItems: 'center',
  },

  bottomText: {
    color: '#CBD5E1',
    fontSize: 14,
  },

  signupText: {
    color: '#60A5FA',
    fontWeight: '700',
  },
});
