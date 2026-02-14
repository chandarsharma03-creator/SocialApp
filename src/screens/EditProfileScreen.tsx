import React, { useState } from 'react';
import { View, TextInput, Button, Image, Alert } from 'react-native';
import * as ImagePicker from 'react-native-image-picker';

export default function EditProfileScreen() {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);

  const pickImage = () => {
    ImagePicker.launchImageLibrary(
      { mediaType: 'photo' },
      (response: any) => {
        if (!response.didCancel && response.assets && response.assets.length > 0) {
          setImageUri(response.assets[0].uri);
        }
      }
    );
  };

  const saveProfile = () => {
    Alert.alert('Profile Saved', `Name: ${name}\nBio: ${bio}`);
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={{ borderBottomWidth: 1, marginBottom: 10 }} />
      <TextInput placeholder="Bio" value={bio} onChangeText={setBio} style={{ borderBottomWidth: 1, marginBottom: 10 }} />
      {imageUri && <Image source={{ uri: imageUri }} style={{ width: 100, height: 100, marginBottom: 10 }} />}
      <Button title="Pick Profile Picture" onPress={pickImage} />
      <Button title="Save Profile" onPress={saveProfile} />
    </View>
  );
}
