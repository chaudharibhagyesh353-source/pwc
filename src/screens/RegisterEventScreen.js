import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../constants/Theme';
import Header from '../components/Header';

export default function RegisterEventScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header title="Register for Event" showBack onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Top Highlight Card */}
        <View style={styles.topCard}>
           <View style={styles.topCardTopRow}>
             <View style={styles.smallImageRect}>
                <Ionicons name="image" size={24} color={Theme.colors.white} />
             </View>
             <View style={styles.topCardInfo}>
               <Text style={styles.topCardTitle}>Grand Cake Competition 2026</Text>
               <View style={styles.infoRow}>
                  <Ionicons name="calendar-outline" size={14} color={Theme.colors.textSecondary} />
                  <Text style={styles.infoText}>Sunday, April 26, 2026</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="time-outline" size={14} color={Theme.colors.textSecondary} />
                  <Text style={styles.infoText}>12:00 PM - 3:00 PM</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="location-outline" size={14} color={Theme.colors.textSecondary} />
                  <Text style={styles.infoText}>Nrutya Dance Academy, Pune</Text>
                </View>
             </View>
           </View>
           
           <View style={styles.divider} />

           <View style={styles.prizeRow}>
             <View style={styles.prizeItem}>
               <Ionicons name="trophy-outline" size={20} color={Theme.colors.warning} />
               <View style={{ marginLeft: 8 }}>
                 <Text style={styles.prizeBold}>Win ₹10,000</Text>
                 <Text style={styles.prizeSub}>1st Prize Cash</Text>
               </View>
             </View>
             <View style={styles.prizeItem}>
               <Ionicons name="ticket-outline" size={20} color={Theme.colors.primary} />
               <View style={{ marginLeft: 8 }}>
                 <Text style={styles.prizeBold}>Entry Fee</Text>
                 <Text style={styles.prizeSub}>₹700</Text>
               </View>
             </View>
           </View>
        </View>

        {/* Content Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>About this Event</Text>
          <Text style={styles.bodyText}>
            Showcase your baking creativity and compete with passionate bakers. This competition is open to all skill levels with complete freedom in theme.
          </Text>
          
          <Text style={styles.sectionTitle}>Rules & Guidelines</Text>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletPoint}>•</Text>
            <Text style={styles.bodyText}>Cake must be prepared at home</Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletPoint}>•</Text>
            <Text style={styles.bodyText}>No baking at venue allowed</Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletPoint}>•</Text>
            <Text style={styles.bodyText}>Only one entry per participant</Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletPoint}>•</Text>
            <Text style={styles.bodyText}>Theme is open (creativity encouraged)</Text>
          </View>

          <Text style={[styles.bodyText, { marginTop: Theme.spacing.s, fontStyle: 'italic', color: Theme.colors.primaryDark }]}>
            *Trophy & certificate for all participants
          </Text>
        </View>

        {/* Form Section */}
        <Text style={styles.formTitle}>Personal Details</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name*</Text>
          <View style={styles.inputWrapper}>
            <Ionicons name="person-outline" size={20} color={Theme.colors.textSecondary} style={styles.inputIcon} />
            <TextInput placeholder="Enter your full name" style={styles.input} />
          </View>
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email*</Text>
          <View style={styles.inputWrapper}>
            <Ionicons name="mail-outline" size={20} color={Theme.colors.textSecondary} style={styles.inputIcon} />
            <TextInput placeholder="Enter your email" keyboardType="email-address" style={styles.input} />
          </View>
        </View>

        <TouchableOpacity 
          style={styles.submitButton}
          onPress={() => navigation.navigate('RegistrationSuccess')}
        >
          <Text style={styles.submitButtonText}>Proceed to Register</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  content: {
    padding: Theme.spacing.m,
    paddingBottom: Theme.spacing.xxl,
  },
  topCard: {
    backgroundColor: Theme.colors.card,
    borderRadius: Theme.radius.large,
    padding: Theme.spacing.m,
    marginBottom: Theme.spacing.m,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  topCardTopRow: {
    flexDirection: 'row',
  },
  smallImageRect: {
    width: 60,
    height: 60,
    borderRadius: Theme.radius.small,
    backgroundColor: '#FF9800',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.m,
  },
  topCardInfo: {
    flex: 1,
  },
  topCardTitle: {
    ...Theme.typography.h3,
    marginBottom: Theme.spacing.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  infoText: {
    ...Theme.typography.caption,
    marginLeft: 6,
  },
  divider: {
    height: 1,
    backgroundColor: Theme.colors.border,
    marginVertical: Theme.spacing.m,
  },
  prizeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  prizeItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prizeBold: {
    ...Theme.typography.body,
    fontWeight: 'bold',
  },
  prizeSub: {
    ...Theme.typography.caption,
  },
  card: {
    backgroundColor: '#FFF9E6', // Keeping a slight warm tint for emphasis or we can use primaryLight. Let's use primaryLight to match Blue theme.
    backgroundColor: Theme.colors.primaryLight,
    borderRadius: Theme.radius.large,
    padding: Theme.spacing.m,
    marginBottom: Theme.spacing.l,
  },
  sectionTitle: {
    ...Theme.typography.subTitle,
    marginBottom: Theme.spacing.s,
    marginTop: Theme.spacing.s,
  },
  bodyText: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    lineHeight: 20,
  },
  bulletItem: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  bulletPoint: {
    ...Theme.typography.body,
    marginRight: 8,
    color: Theme.colors.textSecondary,
  },
  formTitle: {
    ...Theme.typography.h2,
    marginBottom: Theme.spacing.m,
  },
  inputGroup: {
    marginBottom: Theme.spacing.m,
  },
  label: {
    ...Theme.typography.subTitle,
    marginBottom: Theme.spacing.s,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.medium,
    paddingHorizontal: Theme.spacing.s,
    paddingVertical: Theme.spacing.s,
    backgroundColor: Theme.colors.white,
  },
  inputIcon: {
    marginRight: Theme.spacing.s,
  },
  input: {
    flex: 1,
    ...Theme.typography.body,
  },
  submitButton: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: Theme.spacing.m,
    borderRadius: Theme.radius.round,
    alignItems: 'center',
    marginTop: Theme.spacing.l,
  },
  submitButtonText: {
    ...Theme.typography.button,
    color: Theme.colors.white,
  }
});
