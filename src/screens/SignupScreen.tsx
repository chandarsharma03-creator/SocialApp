import React from 'react';
import { View, TextInput,Text, Button, Alert } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';
import { Formik } from 'formik';
import * as Yup from 'yup';

const signupSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Password too short').required('Required'),
});

export default function SignupScreen({ navigation }: any) {
  return (
    <Formik
      initialValues={{ email: '', password: '' }}
      validationSchema={signupSchema}
      onSubmit={async (values) => {
        try {
          await createUserWithEmailAndPassword(auth, values.email, values.password);
          Alert.alert('User Created!');
        } catch (error: any) {
          Alert.alert('Signup Error', error.message);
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

          <Button title="Sign Up" onPress={handleSubmit as any} />
          <Button title="Login" onPress={() => navigation.navigate('Login')} />
        </View>
      )}
    </Formik>
  );
}
