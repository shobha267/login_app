import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Placeholder functions for navigation/actions
  const handleLogin = () => {
    console.log('Attempting login with:', email, password);
    // Add your actual login logic here (e.g., API call, navigation)
  };

  const handleForgotPassword = () => {
    console.log('Navigating to Forgot Password screen...');
    // Add your navigation logic here
  };

  const handleCreateAccount = () => {
    console.log('Navigating to Create New Account screen...');
    // Add your navigation logic here
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      {/* Email Input */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      {/* Password Input */}
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* Main Login Button */}
      <TouchableOpacity 
        style={styles.button}
        onPress={handleLogin} // Added onPress handler
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      
      {/* --- New Buttons Added Below --- */}

      {/* Forgot Password Button */}
      <TouchableOpacity 
        style={styles.linkButton} 
        onPress={handleForgotPassword} // Added onPress handler
      >
        <Text style={styles.linkText}>Forgot Password?</Text>
      </TouchableOpacity>

      {/* Create New Account Button */}
      <TouchableOpacity 
        style={styles.linkButton} 
        onPress={handleCreateAccount} // Added onPress handler
      >
        <Text style={styles.linkText}>Create New Account</Text>
      </TouchableOpacity>

    </View>
  );
}

// --- Stylesheet ---

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff', // Added a white background for clarity
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold', // Made title bold
    textAlign: 'center',
    marginBottom: 30, // Increased margin
    color: '#333',
  },
  input: {
    height: 50, // Added height
    borderWidth: 1,
    borderColor: '#ddd', // Lighter border color
    borderRadius: 5, // Rounded corners
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10, // Added margin to separate from links
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  // --- New Styles for Link Buttons ---
  linkButton: {
    paddingVertical: 10,
    marginTop: 5, // Small gap between links
  },
  linkText: {
    color: '#007bff',
    textAlign: 'center',
    fontSize: 14,
  },
});