// components/FloatingAddButton.js
import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function FloatingAddButton({ onPress, isProcessing }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={styles.touchable}>
        <LinearGradient
          colors={
            isProcessing ? ['#4CAF50', '#2E7D32'] : ['#FFB347', '#FF6A88'] // green when processing
          }
          style={styles.circle}
          start={[0, 0]}
          end={[1, 1]}
        >
          <Text style={styles.plus}>{isProcessing ? '...' : '+'}</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const SIZE = 76;
const PLUS_SIZE = 36;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 18,
    alignSelf: 'center',
    zIndex: 1000,
  },
  touchable: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    overflow: 'visible',
    ...Platform.select({
      android: { elevation: 6 },
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 6 },
      },
    }),
  },
  circle: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plus: {
    color: '#fff',
    fontSize: PLUS_SIZE,
    lineHeight: PLUS_SIZE,
    textAlign: 'center',
    fontWeight: '700',
  },
});