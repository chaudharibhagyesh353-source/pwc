import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../constants/Theme';
import Header from '../components/Header';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header title="Profile" showBack />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarPlaceholder}>
               <Ionicons name="person" size={50} color={Theme.colors.white} />
            </View>
            <View style={styles.badge}>
               <Ionicons name="checkmark" size={14} color={Theme.colors.white} />
            </View>
          </View>

          <Text style={styles.name}>Akshay Bansode</Text>
          <Text style={styles.role}>Managing Director at Chordz Technologies</Text>
          <Text style={styles.role}>Software Solutions Expert</Text>

          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={16} color={Theme.colors.warning} />
            <Text style={styles.ratingText}>4.8 (45 reviews)</Text>
          </View>

          <Text style={styles.description}>
            Helping businesses automate operations and improve productivity through smart software solutions. Specialized in ERP systems and workflow optimization.
          </Text>

          <View style={styles.tagsContainer}>
            <View style={styles.tagWrap}>
              <Text style={styles.tagText}>Automation</Text>
            </View>
            <View style={styles.tagWrap}>
              <Text style={styles.tagText}>Software Development</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.settingsButton}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="settings-outline" size={20} color={Theme.colors.text} style={{ marginRight: Theme.spacing.s }} />
              <Text style={styles.settingsButtonText}>Settings & Privacy</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Theme.colors.textSecondary} />
          </TouchableOpacity>
        </View>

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
  },
  profileCard: {
    backgroundColor: Theme.colors.card,
    borderRadius: Theme.radius.large,
    padding: Theme.spacing.l,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Theme.spacing.l,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FF9800', // Just a varied color
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Theme.colors.success,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Theme.colors.card,
  },
  name: {
    ...Theme.typography.h2,
    marginBottom: Theme.spacing.xs,
  },
  role: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Theme.spacing.m,
    marginBottom: Theme.spacing.l,
  },
  ratingText: {
    ...Theme.typography.body,
    fontWeight: '600',
    marginLeft: 4,
  },
  description: {
    ...Theme.typography.body,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Theme.spacing.l,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: Theme.spacing.xl,
  },
  tagWrap: {
    backgroundColor: '#EAEAEA',
    paddingHorizontal: Theme.spacing.m,
    paddingVertical: Theme.spacing.s,
    borderRadius: Theme.radius.round,
    marginHorizontal: 4,
    marginBottom: Theme.spacing.s,
  },
  tagText: {
    ...Theme.typography.caption,
    fontWeight: '500',
  },
  settingsButton: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EAEAEA',
    padding: Theme.spacing.m,
    borderRadius: Theme.radius.medium,
  },
  settingsButtonText: {
    ...Theme.typography.body,
    fontWeight: '500',
  }
});
