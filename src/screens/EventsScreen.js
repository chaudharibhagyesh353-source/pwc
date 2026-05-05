import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../constants/Theme';
import Header from '../components/Header';

const EVENTS = [
  {
    id: 1,
    tag: 'Competition',
    title: 'Grand Cake Competition 2026',
    date: 'Sunday, April 26, 2026',
    time: '12:00 PM - 3:00 PM',
    location: 'Nrutya Dance Academy, Koregaon Park, Pune',
    attendees: '30 attending',
    entryFee: 'Registration Fee: ₹700',
    imgSource: require('../assets/event1.png')
  },
  {
    id: 2,
    tag: 'Exhibition',
    title: 'Khann Paithani Exhibition',
    date: 'Sunday, April 26, 2026',
    time: '12:00 PM - 3:00 PM',
    location: 'Nehru Memorial Hall, Pune',
    attendees: '120 attending',
    entryFee: 'Registration Fee: ₹250',
    imgSource: require('../assets/event2.png')
  }
];

export default function EventsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header title="Events" showBack />

      <ScrollView contentContainerStyle={styles.listContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Upcoming Events</Text>

        {EVENTS.map((event) => (
          <View key={event.id} style={styles.card}>
            <Image 
              source={event.imgSource} 
              style={styles.eventImage}
              resizeMode="cover"
            />

            <View style={styles.cardContent}>
              <View style={styles.tagWrap}>
                <Text style={styles.tagText}>{event.tag}</Text>
              </View>
              
              <Text style={styles.eventTitle}>{event.title}</Text>

              <View style={styles.infoRow}>
                <Ionicons name="calendar-outline" size={16} color={Theme.colors.textSecondary} />
                <Text style={styles.infoText}>{event.date}</Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="time-outline" size={16} color={Theme.colors.textSecondary} />
                <Text style={styles.infoText}>{event.time}</Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="location-outline" size={16} color={Theme.colors.textSecondary} />
                <Text style={styles.infoText}>{event.location}</Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="people-outline" size={16} color={Theme.colors.textSecondary} />
                <Text style={styles.infoText}>{event.attendees}</Text>
              </View>

              <Text style={styles.entryInfo}>Entry Info: {event.entryFee}</Text>

              <TouchableOpacity 
                style={styles.registerButton}
                onPress={() => navigation.navigate('RegisterEvent')}
              >
                <Text style={styles.registerButtonText}>Register Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  listContainer: {
    padding: Theme.spacing.m,
  },
  sectionTitle: {
    ...Theme.typography.h3,
    marginBottom: Theme.spacing.m,
  },
  card: {
    backgroundColor: Theme.colors.card,
    borderRadius: Theme.radius.large,
    overflow: 'hidden',
    marginBottom: Theme.spacing.l,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  eventImage: {
    width: '100%',
    height: 180,
  },
  cardContent: {
    padding: Theme.spacing.m,
  },
  tagWrap: {
    backgroundColor: '#EAEAEA',
    alignSelf: 'flex-start',
    paddingHorizontal: Theme.spacing.s,
    paddingVertical: 4,
    borderRadius: Theme.radius.round,
    marginBottom: Theme.spacing.s,
  },
  tagText: {
    ...Theme.typography.caption,
    fontWeight: '600',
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
  entryInfo: {
    ...Theme.typography.body,
    fontWeight: '600',
    marginTop: Theme.spacing.s,
    marginBottom: Theme.spacing.m,
  },
  registerButton: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: Theme.spacing.m,
    borderRadius: Theme.radius.round,
    alignItems: 'center',
  },
  registerButtonText: {
    ...Theme.typography.button,
    color: Theme.colors.white,
  }
});
