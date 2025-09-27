// FamilyCare/screens/SettingsScreen.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Switch, Platform, Alert } from 'react-native';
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
  borderColor: '#E0E0E0',
};

const SettingsScreen = ({ navigation }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const toggleDarkMode = () => setIsDarkMode(previousState => !previousState);
  const handleLanguageChange = (lang) => {
    setSelectedLanguage(lang);
    Alert.alert("Language Changed", `App language set to ${lang}`);
  };
  const handleAddFamilyMember = () => {
    Alert.alert("Add Family Member", "Navigate to a form to add a new family member.");
  };
  return (
    <LinearGradient
      colors={[COLORS.backgroundLight, COLORS.backgroundDark]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Settings</Text>
        </View>
        <View style={styles.sectionCard}>
          <TouchableOpacity style={styles.profileRow} onPress={() => Alert.alert("Profile", "View/Edit User Profile")}>
            <View style={styles.avatarPlaceholder}></View>
            <View>
              <Text style={styles.profileName}>Ayesha Siddiqua</Text>
              <Text style={styles.profileViewText}>View Profile</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={COLORS.lightText} style={{marginLeft: 'auto'}} />
          </TouchableOpacity>
        </View>
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeader}>App Preferences</Text>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Language</Text>
            <TouchableOpacity onPress={() => Alert.alert("Select Language", "Choose your language")}>
                <Text style={styles.settingValue}>{selectedLanguage} <Ionicons name="chevron-down" size={16} color={COLORS.lightText} /></Text>
            </TouchableOpacity>
          </View>
          <View style={styles.divider} />
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Dark Mode</Text>
            <Switch
              trackColor={{ false: COLORS.borderColor, true: COLORS.primary }}
              thumbColor={isDarkMode ? COLORS.cardBackground : COLORS.cardBackground}
              ios_backgroundColor="#3e3e3e"
              onValueChange={toggleDarkMode}
              value={isDarkMode}
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Theme</Text>
            <View style={styles.themeSwatches}>
                <TouchableOpacity style={[styles.swatch, { backgroundColor: '#5A8D9F' }]} onPress={() => Alert.alert("Theme", "Primary Theme Selected")} />
                <TouchableOpacity style={[styles.swatch, { backgroundColor: '#F48E89' }]} onPress={() => Alert.alert("Theme", "Accent Theme Selected")} />
            </View>
          </View>
        </View>
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeader}>Family Management</Text>
          <View style={styles.familyMemberRow}>
            <View style={[styles.familyMemberAvatar, { backgroundColor: '#7ED321' }]}></View>
            <Text style={styles.memberName}>Dad</Text>
            <TouchableOpacity onPress={() => Alert.alert("Manage Dad", "Edit family member details")} style={styles.manageButton}>
                <Text style={styles.manageButtonText}>Manage</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.divider} />
          <View style={styles.familyMemberRow}>
            <View style={[styles.familyMemberAvatar, { backgroundColor: '#5C9CEE' }]}></View>
            <Text style={styles.memberName}>Mom</Text>
            <TouchableOpacity onPress={() => Alert.alert("Manage Mom", "Edit family member details")} style={styles.manageButton}>
                <Text style={styles.manageButtonText}>Manage</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.addFamilyButton} onPress={handleAddFamilyMember}>
            <Ionicons name="person-add-outline" size={24} color={COLORS.primary} />
            <Text style={styles.addFamilyButtonText}>Add New Family Member</Text>
          </TouchableOpacity>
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
    marginBottom: 25,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  sectionCard: {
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
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 15,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#D1E6E8',
    marginRight: 15,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  profileName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  profileViewText: {
    fontSize: 14,
    color: COLORS.lightText,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  settingLabel: {
    fontSize: 16,
    color: COLORS.text,
  },
  settingValue: {
      fontSize: 16,
      color: COLORS.lightText,
      fontWeight: '600',
  },
  themeSwatches: {
      flexDirection: 'row',
  },
  swatch: {
      width: 30,
      height: 30,
      borderRadius: 15,
      marginLeft: 10,
      borderWidth: 1,
      borderColor: COLORS.borderColor,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.borderColor,
    marginVertical: 5,
  },
  familyMemberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  familyMemberAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 15,
    borderWidth: 1,
    borderColor: COLORS.borderColor,
  },
  memberName: {
    fontSize: 16,
    color: COLORS.text,
    flex: 1,
  },
  manageButton: {
    backgroundColor: COLORS.backgroundLight,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
  },
  manageButtonText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
  addFamilyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#E6F0F2',
  },
  addFamilyButtonText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
});
export default SettingsScreen;