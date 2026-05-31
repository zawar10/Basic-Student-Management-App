import { CommonActions } from '@react-navigation/native';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const SWITCH_TRACK_COLOR = { false: '#e2e8f0', true: '#93c5fd' };

export default function AddStudentScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [isActive, setIsActive] = useState(true);

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !phone.trim() || !city.trim()) {
      Alert.alert('Validation Error', 'All fields are required. Please fill in every field.');
      return;
    }

    const username = name.trim().toLowerCase().replace(/\s+/g, '.');

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      username,
      email: email.trim(),
      phone: phone.trim(),
      website: '',
      address: {
        city: city.trim(),
      },
      company: {
        name: 'Student Org',
      },
      isActive,
    };

    navigation.dispatch(
      CommonActions.navigate({
        name: 'HomeScreen',
        params: { newStudent },
        merge: true,
      })
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter full name"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Enter email address"
          placeholderTextColor="#94a3b8"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Phone</Text>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          placeholder="Enter phone number"
          placeholderTextColor="#94a3b8"
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>City</Text>
        <TextInput
          style={styles.input}
          value={city}
          onChangeText={setCity}
          placeholder="Enter city"
          placeholderTextColor="#94a3b8"
        />

        <View style={styles.switchRow}>
          <Text style={styles.label}>Active Student</Text>
          <Switch
            value={isActive}
            onValueChange={setIsActive}
            trackColor={SWITCH_TRACK_COLOR}
            thumbColor={isActive ? 'blue' : '#cbd5e1'}
          />
        </View>

        <Text style={styles.switchHint}>
          {isActive ? 'Student is active' : 'Student is inactive'}
        </Text>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Add Student</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0f172a',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  switchHint: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 4,
    marginBottom: 8,
  },
  submitButton: {
    backgroundColor: 'black',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 28,
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '700',
  },
});
