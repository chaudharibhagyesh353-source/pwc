import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import Theme from '../constants/Theme';
import Header from '../components/Header';

const SERVICE_CATEGORIES = ['Marketing', 'Finance', 'Design', 'Technology', 'HR', 'Legal', 'Consulting', 'Content'];

export default function AddReferenceScreen({ navigation }) {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [businessType, setBusinessType] = useState('');

  const toggleCategory = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter(c => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : null}
    >
      <Header 
        title="Add Reference" 
        showBack 
        onBack={() => navigation.goBack()} 
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Select Member*</Text>
          <View style={styles.inputWrapper}>
            <Ionicons name="search" size={20} color={Theme.colors.textSecondary} style={styles.inputIcon} />
            <TextInput 
              placeholder="Search member" 
              style={styles.input} 
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Business Type*</Text>
          <View style={[styles.inputWrapper, { paddingVertical: 0 }]}>
            <Picker
              selectedValue={businessType}
              onValueChange={(itemValue) => setBusinessType(itemValue)}
              style={styles.picker}
            >
              <Picker.Item label="Select business type" value="" color={Theme.colors.textSecondary} />
              <Picker.Item label="B2B Services" value="b2b" />
              <Picker.Item label="B2C Product" value="b2c" />
              <Picker.Item label="SaaS" value="saas" />
              <Picker.Item label="E-Commerce" value="ecommerce" />
            </Picker>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Service Category*</Text>
          <View style={styles.pillsContainer}>
            {SERVICE_CATEGORIES.map(cat => {
              const isSelected = selectedCategories.includes(cat);
              return (
                <TouchableOpacity 
                  key={cat}
                  style={[styles.pill, isSelected && styles.pillSelected]}
                  onPress={() => toggleCategory(cat)}
                >
                  <Text style={[styles.pillText, isSelected && styles.pillTextSelected]}>{cat}</Text>
                </TouchableOpacity>
              )
            })}
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description*</Text>
          <TextInput 
            style={[styles.inputWrapper, styles.textArea]}
            placeholder="Share your experience working with this member..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Link (Optional)</Text>
          <TextInput 
            style={styles.inputWrapper}
            placeholder="e.g., Portfolio, LinkedIn, Website"
          />
        </View>

        <TouchableOpacity style={styles.submitButton}>
          <Text style={styles.submitButtonText}>Submit Reference</Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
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
  inputGroup: {
    marginBottom: Theme.spacing.l,
  },
  label: {
    ...Theme.typography.subTitle,
    marginBottom: Theme.spacing.s,
    color: Theme.colors.text,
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
    paddingVertical: Platform.OS === 'ios' ? Theme.spacing.s : 0,
  },
  picker: {
    flex: 1,
    marginHorizontal: -8,
  },
  textArea: {
    height: 100,
    alignItems: 'flex-start',
  },
  pillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  pill: {
    backgroundColor: Theme.colors.card,
    paddingHorizontal: Theme.spacing.m,
    paddingVertical: Theme.spacing.s,
    borderRadius: Theme.radius.round,
    marginRight: Theme.spacing.s,
    marginBottom: Theme.spacing.s,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  pillSelected: {
    backgroundColor: Theme.colors.primaryLight,
    borderColor: Theme.colors.primary,
  },
  pillText: {
    ...Theme.typography.body,
    fontWeight: '500',
    color: Theme.colors.textSecondary,
  },
  pillTextSelected: {
    color: Theme.colors.primaryDark,
  },
  submitButton: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: Theme.spacing.m,
    borderRadius: Theme.radius.round,
    alignItems: 'center',
    marginTop: Theme.spacing.m,
  },
  submitButtonText: {
    ...Theme.typography.button,
    color: Theme.colors.white,
  }
});
