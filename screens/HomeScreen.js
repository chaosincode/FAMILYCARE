// FamilyCare/screens/HomeScreen.js
import React from 'react';
import { StyleSheet, Text, View, ScrollView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const COLORS = {
  primary: '#5A8D9F',
  secondary: '#FFC107',
  accent: '#F48E89',
  cardBackground: '#FFFFFF',
  text: '#333333',
  lightText: '#666666',
  backgroundLight: '#E8F3F7',
  backgroundDark: '#DCE6EB',
};

const HomeScreen = ({ navigation }) => {
  return (
    <LinearGradient
      colors={[COLORS.backgroundLight, COLORS.backgroundDark]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.dateText}>Wednesday, Sep 17</Text>
          <View style={styles.profileContainer}>
            <Text style={styles.greetingText}>Hello, Ayesha!</Text>
            <View style={styles.avatarPlaceholder}></View>
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardHeader}>Upcoming Reminder</Text>
          <View style={styles.reminderItem}>
            <View style={styles.pillIconBg}>
              <Ionicons name="medkit-outline" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.reminderDetails}>
              <Text style={styles.medicineName}>Amoxicillin • 500mg</Text>
              <Text style={styles.timeText}>9:00 AM</Text>
            </View>
          </View>
          <View style={styles.voiceNoteRow}>
            <Ionicons name="play-circle-outline" size={32} color={COLORS.accent} />
            <Text style={styles.voiceNoteText}>Play Voice Note</Text>
          </View>
          <View style={styles.actionButtonRow}>
            <View style={[styles.actionButton, { backgroundColor: COLORS.primary }]}>
              <Text style={styles.actionButtonText}>Take Now</Text>
            </View>
            <View style={[styles.actionButton, { backgroundColor: COLORS.secondary }]}>
              <Text style={styles.actionButtonText}>Snooze</Text>
            </View>
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardHeader}>Family Status</Text>
          <View style={styles.familyGrid}>
            <View style={styles.familyMember}>
              <View style={[styles.familyAvatar, { borderColor: '#7ED321' }]}></View>
              <Text style={styles.memberName}>Dad</Text>
            </View>
            <View style={styles.familyMember}>
              <View style={[styles.familyAvatar, { borderColor: '#5C9CEE' }]}></View>
              <Text style={styles.memberName}>Mom</Text>
            </View>
            <View style={styles.familyMember}>
              <View style={[styles.familyAvatar, { borderColor: COLORS.accent }]}></View>
              <Text style={styles.memberName}>Sarah</Text>
            </View>
          </View>
          <Text style={styles.stepsText}>Daily Steps: 7,500 steps</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardHeader}>Health Records Summary</Text>
          <Text style={styles.placeholderText}>No recent records. Add some!</Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  dateText: {
    fontSize: 15,
    color: COLORS.lightText,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greetingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginRight: 10,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D1E6E8',
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  cardHeader: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 15,
  },
  reminderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  pillIconBg: {
    backgroundColor: '#E8F3F7',
    borderRadius: 12,
    padding: 8,
    marginRight: 15,
  },
  reminderDetails: {
    flex: 1,
  },
  medicineName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  timeText: {
    fontSize: 14,
    color: COLORS.lightText,
  },
  voiceNoteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  voiceNoteText: {
    marginLeft: 8,
    color: COLORS.accent,
    fontWeight: '600',
    fontSize: 15,
  },
  actionButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  familyGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  familyMember: {
    alignItems: 'center',
    marginHorizontal: 10,
    marginBottom: 10,
  },
  familyAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    marginBottom: 8,
    backgroundColor: '#F0F0F0',
  },
  memberName: {
    fontSize: 14,
    color: COLORS.text,
  },
  stepsText: {
    fontSize: 15,
    color: COLORS.lightText,
    textAlign: 'center',
    marginTop: 10,
  },
  placeholderText: {
    fontSize: 14,
    color: COLORS.lightText,
    textAlign: 'center',
    paddingVertical: 10,
  }
});
export default HomeScreen;