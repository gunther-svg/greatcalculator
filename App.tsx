import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, Image, ScrollView, Platform } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { theme } from './src/theme';
import { Calculator } from './src/Calculator';
import { solveMathProblemFromImage } from './src/GeminiAPI';

export default function App() {
  const [mode, setMode] = useState<'calc' | 'ai'>('calc');
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [imageUri, setImageUri] = useState<string | null>(null);

  const takePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    
    if (permissionResult.granted === false) {
      alert("You've refused to allow this app to access your camera!");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled && result.assets[0].base64) {
      setImageUri(result.assets[0].uri);
      processImage(result.assets[0].base64, result.assets[0].mimeType || 'image/jpeg');
    }
  };

  const processImage = async (base64: string, mimeType: string) => {
    setLoading(true);
    setAiResponse(null);
    try {
      const response = await solveMathProblemFromImage(base64, mimeType);
      setAiResponse(response);
    } catch (e) {
      setAiResponse("Failed to solve the problem. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.header}>
        <TouchableOpacity 
          style={[styles.tab, mode === 'calc' && styles.activeTab]} 
          onPress={() => setMode('calc')}
        >
          <Text style={[styles.tabText, mode === 'calc' && styles.activeTabText]}>Calculator</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, mode === 'ai' && styles.activeTab]} 
          onPress={() => setMode('ai')}
        >
          <Text style={[styles.tabText, mode === 'ai' && styles.activeTabText]}>AI Solver</Text>
        </TouchableOpacity>
      </View>

      {mode === 'calc' ? (
        <Calculator />
      ) : (
        <View style={styles.aiContainer}>
          <ScrollView contentContainerStyle={styles.scrollContent}>
            {imageUri && (
              <Image source={{ uri: imageUri }} style={styles.previewImage} />
            )}
            
            {loading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={theme.colors.accent1} />
                <Text style={styles.loadingText}>Analyzing problem...</Text>
              </View>
            )}

            {aiResponse && !loading && (
              <View style={styles.responseCard}>
                <Text style={styles.responseText}>{aiResponse}</Text>
              </View>
            )}

            {!imageUri && !loading && !aiResponse && (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>Take a photo of a math problem to get a step-by-step solution!</Text>
              </View>
            )}
          </ScrollView>

          <View style={styles.bottomBar}>
            <TouchableOpacity style={styles.cameraButton} onPress={takePhoto}>
              <Text style={styles.cameraButtonText}>Take Photo</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: Platform.OS === 'android' ? 40 : 0,
  },
  header: {
    flexDirection: 'row',
    padding: theme.spacing.md,
    justifyContent: 'center',
    gap: 20,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: theme.colors.surfaceActive,
  },
  tabText: {
    color: theme.colors.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  activeTabText: {
    color: theme.colors.textPrimary,
  },
  aiContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.md,
    paddingBottom: 20,
  },
  previewImage: {
    width: '100%',
    height: 250,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.lg,
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  loadingText: {
    color: theme.colors.accent1,
    marginTop: 10,
    fontSize: 16,
  },
  responseCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.accent1,
  },
  responseText: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    lineHeight: 24,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 80,
  },
  emptyStateText: {
    color: theme.colors.textSecondary,
    fontSize: 18,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  bottomBar: {
    padding: 20,
    paddingBottom: 40,
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  cameraButton: {
    backgroundColor: theme.colors.accent1,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: theme.borderRadius.round,
    elevation: 5,
    shadowColor: theme.colors.accent1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  cameraButtonText: {
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: 'bold',
  }
});
