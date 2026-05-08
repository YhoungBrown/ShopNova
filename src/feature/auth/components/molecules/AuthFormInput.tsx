import { View, StyleSheet } from 'react-native';
import React from 'react';
import FormInput from '../../../../shared/components/atoms/FormInput';

type LoginProps = {
  formType: 'login';
  email: string;
  password: string;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
};

type RegisterProps = {
  formType: 'register';
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  setName: (value: string) => void;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  setConfirmPassword: (value: string) => void;
};

type Props = LoginProps | RegisterProps;

const AuthFormInput = (props: Props) => {
  return (
    <View>
      {props.formType === 'register' && (
        <FormInput
          label="Name"
          placeholder="John Doe"
          value={props.name || ''}
          onChangeText={props.setName || (() => {})}
        />
      )}

      <FormInput
        label="Email"
        placeholder="Enter your email"
        value={props.email}
        onChangeText={props.setEmail}
        keyboardType="email-address"
      />

      <FormInput
        label="Password"
        placeholder="Enter your password"
        value={props.password}
        onChangeText={props.setPassword}
        secureTextEntry
      />

      {props.formType === 'register' && (
        <FormInput
          label="Confirm Password"
          placeholder="Enter your password again"
          value={props.confirmPassword}
          onChangeText={props.setConfirmPassword || (() => {})}
          secureTextEntry
        />
      )}
    </View>
  );
};

export default AuthFormInput;

const styles = StyleSheet.create({});
