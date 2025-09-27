// FamilyCare/screens/HealthRecordsScreen.js
import React, { useState } from 'react';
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
  tabInactive: '#A0A0A0',
};

const HealthRecordsScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('bloodPressure');
  const records = {
    bloodPressure: [
      { id: '1', date: 'Sep 16', time: '8:00 AM', value: '120/80 mmHg' },
      { id: '2', date: 'Sep 15', time: '7:30 AM', value: '122/82 mmHg' },
      { id: '3', date: 'Sep 14', time: '8:15 AM', value: '118/78 mmHg' },
    ],
    bloodSugar: [
      { id: '4', date: 'Sep 16', time: '9:00 AM', value: '95 mg/dL' },
      { id: '5', date: 'Sep 15', time: '8:45 AM', value: '102 mg/dL' },
    ],
    steps: [
      { id: '6', date: 'Sep 16', time: 'End of Day', value: '7,890 steps' },
      { id: '7', date: 'Sep 15', time: 'End of Day', value: '6,200 steps' },
    ]
  };

  const renderRecordsList = (data) => (
    data.length > 0 ? (
      data.map(record => (
        <View key={record.id} style={styles.recordItem}>
          <Text style={styles.recordDate}>{record.date} at {record.time}</Text>
          <Text style={styles.recordValue}>{record.value}</Text>
        </View>
      ))
    ) : (
      <Text style={styles.noRecordsText}>No records for this category yet.</Text>
    )
  );
  return (
    <LinearGradient
      colors={[COLORS.backgroundLight, COLORS.backgroundDark]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Health Records</Text>
          <TouchableOpacity style={styles.addButton}>
            <Ionicons name="add-circle-outline" size={30} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'bloodPressure' && styles.activeTab]}
            onPress={() => setActiveTab('bloodPressure')}
          >
            <Text style={[styles.tabText, activeTab === 'bloodPressure' && styles.activeTabText]}>Blood Pressure</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'bloodSugar' && styles.activeTab]}
            onPress={() => setActiveTab('bloodSugar')}
          >
            <Text style={[styles.tabText, activeTab === 'bloodSugar' && styles.activeTabText]}>Blood Sugar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'steps' && styles.activeTab]}
            onPress={() => setActiveTab('steps')}
          >
            <Text style={[styles.tabText, activeTab === 'steps' && styles.activeTabText]}>Steps</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.chartArea}>
          <Text style={styles.chartPlaceholderText}>Chart for {activeTab} data will go here.</Text>
        </View>
        <View style={styles.recordsListCard}>
          <Text style={styles.cardHeader}>Recent Readings</Text>
          {renderRecordsList(records[activeTab])}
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
    marginBottom: 20,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  addButton: {
    padding: 5,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 15,
    marginBottom: 20,
    padding: 5,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 14,
    color: COLORS.tabInactive,
    fontWeight: 'bold',
  },
  activeTabText: {
    color: COLORS.cardBackground,
  },
  chartArea: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    padding: 20,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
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
  chartPlaceholderText: {
    fontSize: 16,
    color: COLORS.lightText,
    fontStyle: 'italic',
  },
  recordsListCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    padding: 20,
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
  recordItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  recordDate: {
    fontSize: 15,
    color: COLORS.lightText,
  },
  recordValue: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  noRecordsText: {
    fontSize: 14,
    color: COLORS.lightText,
    textAlign: 'center',
    paddingVertical: 15,
  },
});
export default HealthRecordsScreen;