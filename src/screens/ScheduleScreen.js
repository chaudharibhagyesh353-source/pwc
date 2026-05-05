import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import Theme from '../constants/Theme';
import Header from '../components/Header';
import { Calendar } from 'react-native-calendars';

const TIME_SLOTS = [
  '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM'
];

export default function ScheduleScreen() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('9:00 AM');
  const [notes, setNotes] = useState('');

  return (
    <View style={styles.container}>
      <Header title="Schedule 1:1" showBack />
      
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.calendarContainer}>
          <Calendar
            onDayPress={day => {
              setSelectedDate(day.dateString);
            }}
            markedDates={{
              [selectedDate]: { selected: true, disableTouchEvent: true, selectedColor: Theme.colors.primary }
            }}
            theme={{
              todayTextColor: Theme.colors.primary,
              arrowColor: Theme.colors.primary,
              selectedDayBackgroundColor: Theme.colors.primary,
            }}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Select Time</Text>
        </View>
        
        <View style={styles.timeGrid}>
          {TIME_SLOTS.map((time, index) => (
            <TouchableOpacity 
              key={index} 
              style={[
                styles.timeSlot, 
                selectedTime === time && styles.timeSlotSelected
              ]}
              onPress={() => setSelectedTime(time)}
            >
              <Text style={[
                styles.timeText,
                selectedTime === time && styles.timeTextSelected
              ]}>{time}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Notes (Optional)</Text>
        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={4}
            value={notes}
            onChangeText={setNotes}
            placeholder="Write your notes here..."
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>{notes.length}/250</Text>
        </View>

      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmButton}>
          <Text style={styles.confirmButtonText}>Confirm Meeting</Text>
        </TouchableOpacity>
      </View>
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
  calendarContainer: {
    backgroundColor: Theme.colors.card,
    borderRadius: Theme.radius.large,
    overflow: 'hidden',
    marginBottom: Theme.spacing.l,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.m,
  },
  sectionTitle: {
    ...Theme.typography.h3,
    marginBottom: Theme.spacing.m,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.l,
  },
  timeSlot: {
    width: '30%',
    paddingVertical: Theme.spacing.s,
    paddingHorizontal: Theme.spacing.xs,
    borderRadius: Theme.radius.small,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    alignItems: 'center',
    marginBottom: Theme.spacing.m,
  },
  timeSlotSelected: {
    backgroundColor: Theme.colors.primaryLight,
    borderColor: Theme.colors.primary,
  },
  timeText: {
    ...Theme.typography.body,
    fontWeight: '500',
    color: Theme.colors.text,
  },
  timeTextSelected: {
    color: Theme.colors.primaryDark,
  },
  textAreaContainer: {
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.medium,
    padding: Theme.spacing.s,
  },
  textArea: {
    height: 100,
    ...Theme.typography.body,
  },
  charCount: {
    ...Theme.typography.caption,
    textAlign: 'right',
    marginTop: Theme.spacing.xs,
  },
  footer: {
    padding: Theme.spacing.m,
    backgroundColor: Theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
  },
  confirmButton: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: Theme.spacing.m,
    borderRadius: Theme.radius.round,
    alignItems: 'center',
  },
  confirmButtonText: {
    ...Theme.typography.button,
    color: Theme.colors.white,
  }
});
