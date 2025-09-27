// FamilyCare/screens/MedicineScreen.js
import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Platform } from 'react-native';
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
  lightBlueCard: '#D1E6E8',
  greenConfirm: '#7ED321',
};

const MedicineScreen = ({ navigation }) => {
  const todayReminders = [
    { id: '1', name: 'Amoxicillin', dosage: '500mg', time: '9:00 AM', status: 'upcoming', voiceNote: true },
    { id: '2', name: 'Vitamin D', dosage: '1 tablet', time: '1:00 PM', status: 'upcoming', voiceNote: false },
    { id: '3', name: 'Lisinopril', dosage: '10mg', time: '7:00 PM', status: 'upcoming', voiceNote: true },
    { id: '4', name: 'Multivitamin', dosage: '1 tablet', time: '8:00 PM', status: 'taken', voiceNote: false },
  ];

  const renderReminderCard = (reminder) => (
    <View key={reminder.id} style={[styles.card, reminder.status === 'upcoming' && styles.upcomingCard]}>
      {reminder.status === 'upcoming' && (
        <Text style={styles.upcomingHeader}>Take Now</Text>
      )}
      <View style={styles.reminderItem}>
        <View style={styles.pillIconBg}>
          <Ionicons name="medkit-outline" size={24} color={COLORS.primary} />
        </View>
        <View style={styles.reminderDetails}>
          <Text style={styles.medicineName}>{reminder.name} • {reminder.dosage}</Text>
          <Text style={styles.timeText}>{reminder.time}</Text>
        </View>
      </View>
      {reminder.voiceNote && (
        <View style={styles.voiceNoteRow}>
          <Ionicons name="play-circle-outline" size={32} color={COLORS.accent} />
          <Text style={styles.voiceNoteText}>Play Voice Note</Text>
        </View>
      )}
      <View style={styles.actionButtonRow}>
        {reminder.status === 'upcoming' ? (
          <>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: COLORS.primary }]}>
              <Text style={styles.actionButtonText}>Confirm Now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: COLORS.secondary }]}>
              <Text style={styles.actionButtonText}>Snooze</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.takenStatus}>
            <Ionicons name="checkmark-circle" size={24} color={COLORS.greenConfirm} />
            <Text style={styles.takenStatusText}>Taken</Text>
          </View>
        )}
      </View>
    </View>
  );
  return (
    <LinearGradient
      colors={[COLORS.backgroundLight, COLORS.backgroundDark]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Medicine Schedule</Text>
          <TouchableOpacity
            style={styles.addMedicineButton}
            onPress={() => navigation.navigate('OCRScreen')}
          >
            <Ionicons name="add-circle-outline" size={30} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
        <Text style={styles.dateSubText}>Today, September 17</Text>
        {todayReminders.map(renderReminderCard)}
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
    marginBottom: 5,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  addMedicineButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addMedicineButtonText: {
    color: '#fff',
    marginLeft: 5,
    fontWeight: 'bold',
  },
  dateSubText: {
    fontSize: 15,
    color: COLORS.lightText,
    marginBottom: 20,
  },
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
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
  upcomingCard: {
    backgroundColor: COLORS.lightBlueCard,
  },
  upcomingHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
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
  takenStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    backgroundColor: '#E6FFE6',
    borderRadius: 12,
    paddingVertical: 14,
  },
  takenStatusText: {
    marginLeft: 8,
    color: COLORS.greenConfirm,
    fontWeight: 'bold',
    fontSize: 16,
  }
});
export default MedicineScreen;