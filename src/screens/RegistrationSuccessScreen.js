import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../constants/Theme';

export default function RegistrationSuccessScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      
      <View style={styles.successIconContainer}>
        <View style={styles.outerCircle}>
          <View style={styles.innerCircle}>
             <Ionicons name="checkmark" size={60} color={Theme.colors.white} />
          </View>
        </View>
      </View>

      <Text style={styles.title}>Registration Successful</Text>
      <Text style={styles.subtitle}>You're all set for the event!</Text>

      <View style={styles.eventCard}>
        <Text style={styles.eventTitle}>Grand Cake Competition 2026</Text>
        <View style={styles.infoRow}>
          <Ionicons name="calendar-outline" size={16} color={Theme.colors.textSecondary} />
          <Text style={styles.infoText}>Sunday, April 26, 2026</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="time-outline" size={16} color={Theme.colors.textSecondary} />
          <Text style={styles.infoText}>12:00 PM - 3:00 PM</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={16} color={Theme.colors.textSecondary} />
          <Text style={styles.infoText}>Nrutya Dance Academy, Koregaon Park, Pune</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="people-outline" size={16} color={Theme.colors.textSecondary} />
          <Text style={styles.infoText}>30 attending</Text>
        </View>

        <View style={styles.whatsNextCard}>
          <Text style={styles.whatsNextTitle}>What's Next?</Text>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletPoint}>•</Text>
            <Text style={styles.whatsNextText}>A confirmation email has been sent to your registered email</Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletPoint}>•</Text>
            <Text style={styles.whatsNextText}>You can view your ticket in the Events section</Text>
          </View>
        </View>

        <View style={styles.actionButtonsRow}>
          <TouchableOpacity style={styles.outlineActionBtn}>
            <Ionicons name="download-outline" size={20} color={Theme.colors.text} />
            <Text style={styles.outlineActionText}>Download Ticket</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.outlineActionBtn}>
            <Ionicons name="share-social-outline" size={20} color={Theme.colors.text} />
            <Text style={styles.outlineActionText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.primaryButton}
        onPress={() => navigation.navigate('Events')}
      >
        <Text style={styles.primaryButtonText}>View All Events</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.secondaryButton}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.secondaryButtonText}>Back to Home</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Theme.colors.background,
    padding: Theme.spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successIconContainer: {
    marginBottom: Theme.spacing.l,
  },
  outerCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Theme.colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...Theme.typography.h1,
    marginBottom: Theme.spacing.xs,
  },
  subtitle: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginBottom: Theme.spacing.xl,
  },
  eventCard: {
    width: '100%',
    backgroundColor: Theme.colors.card,
    borderRadius: Theme.radius.large,
    padding: Theme.spacing.m,
    marginBottom: Theme.spacing.xl,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  eventTitle: {
    ...Theme.typography.h2,
    marginBottom: Theme.spacing.m,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.s,
  },
  infoText: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginLeft: Theme.spacing.s,
  },
  whatsNextCard: {
    backgroundColor: '#FFF9E6',
    backgroundColor: Theme.colors.primaryLight,
    borderRadius: Theme.radius.medium,
    padding: Theme.spacing.m,
    marginTop: Theme.spacing.m,
    marginBottom: Theme.spacing.m,
  },
  whatsNextTitle: {
    ...Theme.typography.subTitle,
    marginBottom: Theme.spacing.s,
  },
  bulletItem: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  bulletPoint: {
    ...Theme.typography.caption,
    marginRight: 6,
    color: Theme.colors.textSecondary,
  },
  whatsNextText: {
    ...Theme.typography.caption,
    color: Theme.colors.textSecondary,
    flex: 1,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Theme.spacing.s,
  },
  outlineActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.round,
    paddingVertical: Theme.spacing.s,
    marginHorizontal: Theme.spacing.xs,
  },
  outlineActionText: {
    ...Theme.typography.body,
    fontWeight: '500',
    marginLeft: Theme.spacing.xs,
  },
  primaryButton: {
    width: '100%',
    backgroundColor: Theme.colors.primary,
    paddingVertical: Theme.spacing.m,
    borderRadius: Theme.radius.round,
    alignItems: 'center',
    marginBottom: Theme.spacing.m,
  },
  primaryButtonText: {
    ...Theme.typography.button,
    color: Theme.colors.white,
  },
  secondaryButton: {
    width: '100%',
    backgroundColor: Theme.colors.border,
    paddingVertical: Theme.spacing.m,
    borderRadius: Theme.radius.round,
    alignItems: 'center',
  },
  secondaryButtonText: {
    ...Theme.typography.button,
    color: Theme.colors.text,
  }
});
