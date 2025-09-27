import React, { useState } from 'react';
import { View, Text, Button, Image, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import Constants from 'expo-constants'; // New import

// Correct way to get the API key from your app.json file
const YOUR_API_KEY = Constants.manifest.extra.OCR_API_KEY;
const YOUR_API_ENDPOINT = `https://vision.googleapis.com/v1/images:annotate?key=${YOUR_API_KEY}`;

const OCRScreen = () => {
  const [imageUri, setImageUri] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
      base64: true,
    });

    if (!result.cancelled) {
      setImageUri(result.uri);
      processImageForOcr(result.base64);
    }
  };

  const takePhoto = async () => {
    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
      base64: true,
    });

    if (!result.cancelled) {
      setImageUri(result.uri);
      processImageForOcr(result.base64);
    }
  };

  const processImageForOcr = async (base64Image) => {
    setLoading(true);
    setExtractedText('');

    try {
      const response = await fetch(YOUR_API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          requests: [
            {
              image: {
                content: base64Image,
              },
              features: [
                {
                  type: "TEXT_DETECTION",
                },
              ],
            },
          ],
        }),
      });

      const data = await response.json();
      const text = data.responses[0].fullTextAnnotation.text || "No text found.";
      setExtractedText(text);

    } catch (error) {
      console.error('API Error:', error);
      Alert.alert('API Error', 'Could not extract text from the image. Please check your API key and network.');
      setExtractedText('Failed to extract text.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hi, welcome!</Text>
      <View style={styles.buttonContainer}>
        <Button title="Select from Gallery" onPress={pickImage} />
        <Button title="Take Photo" onPress={takePhoto} />
      </View>

      {imageUri && (
        <View style={styles.imageContainer}>
          <Text style={styles.imageLabel}>Selected Image:</Text>
          <Image source={{ uri: imageUri }} style={styles.image} />
        </View>
      )}

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" style={styles.loading} />
      ) : (
        extractedText.length > 0 && (
          <View style={styles.textContainer}>
            <Text style={styles.textLabel}>Extracted Text:</Text>
            <Text style={styles.extractedText}>{extractedText}</Text>
          </View>
        )
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  imageLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  image: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  loading: {
    marginTop: 20,
  },
  textContainer: {
    marginTop: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    width: '100%',
  },
  textLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  extractedText: {
    fontSize: 14,
  },
});

export default OCRScreen;