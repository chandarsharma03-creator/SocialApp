import React from 'react';
import { View, TextInput, Button, Alert, Text } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';
import { Formik } from 'formik';
import * as Yup from 'yup';

const loginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Too short!').required('Required'),
});

export default function LoginScreen({ navigation }: any) {
  return (
    <Formik
      initialValues={{ email: '', password: '' }}
      validationSchema={loginSchema}
      onSubmit={async (values) => {
        try {
          await signInWithEmailAndPassword(auth, values.email, values.password);
          Alert.alert('Logged in!');
        } catch (error: any) {
          Alert.alert('Login Error', error.message);
        }
      }}
    >
      {({ handleChange, handleSubmit, values, errors }) => (
        <View style={{ padding: 20 }}>
          <TextInput
            placeholder="Email"
            onChangeText={handleChange('email')}
            value={values.email}
            style={{ borderBottomWidth: 1, marginBottom: 10 }}
          />
          {errors.email && <Text>{errors.email}</Text>}

          <TextInput
            placeholder="Password"
            secureTextEntry
            onChangeText={handleChange('password')}
            value={values.password}
            style={{ borderBottomWidth: 1, marginBottom: 10 }}
          />
          {errors.password && <Text>{errors.password}</Text>}

          <Button title="Login" onPress={handleSubmit as any} />
          <Button title="Forgot Password?" onPress={() => navigation.navigate('ForgotPassword')} />
          <Button title="Sign Up" onPress={() => navigation.navigate('Signup')} />
        </View>
      )}
    </Formik>
  );
}
