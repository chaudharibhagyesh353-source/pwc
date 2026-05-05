import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../constants/Theme';
import Header from '../components/Header';

const CATEGORIES = ['All', 'Marketing', 'Finance', 'Design', 'Technology', 'HR'];

const REFERENCES = [
  {
    id: 1,
    name: 'Marketing Strategy',
    role: 'Priya Deskmukh',
    quote: 'Priya helped us 3x our social media engagement in just 2 months. Highly strategic and results-driven!',
    tags: ['Marketing', 'Social Media'],
    recommendedBy: 'Kavya Nair',
    rating: 4.8,
    likes: 20,
    comments: 3,
    avatarColor: '#2196F3'
  },
  {
    id: 2,
    name: 'Sneha Patel',
    role: 'Creative Studio',
    quote: 'Sneha created a beautiful brand identity for our startup. Professional, creative, and collaborative!',
    tags: ['Design', 'Branding'],
    recommendedBy: 'Meera Joshi',
    rating: 4.7,
    likes: 25,
    comments: 3,
    avatarColor: '#9C27B0'
  }
];

export default function ReferenceScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <View style={styles.container}>
      <Header title="References" showBack />

      {/* Categories Horizontal Scroll */}
      <View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {CATEGORIES.map((cat, index) => (
            <TouchableOpacity 
              key={index}
              style={[
                styles.categoryTab,
                activeCategory === cat && styles.categoryTabActive
              ]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text style={[
                styles.categoryText,
                activeCategory === cat && styles.categoryTextActive
              ]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer} showsVerticalScrollIndicator={false}>
        {REFERENCES.map((ref) => (
          <View key={ref.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={[styles.avatar, { backgroundColor: ref.avatarColor }]}>
                <Ionicons name="person" size={24} color={Theme.colors.white} />
              </View>
              <View style={styles.headerText}>
                <Text style={styles.name}>{ref.name}</Text>
                <Text style={styles.role}>{ref.role}</Text>
              </View>
              <TouchableOpacity>
                <Ionicons name="bookmark-outline" size={24} color={Theme.colors.text} />
              </TouchableOpacity>
            </View>

            <Text style={styles.quoteText}>{ref.quote}</Text>

            <View style={styles.tagsContainer}>
              {ref.tags.map((tag, i) => (
                <View key={i} style={styles.tagWrap}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>

            <View style={styles.divider} />

            <View style={styles.cardFooter}>
              <View style={styles.recommenderInfo}>
                <View style={styles.smallAvatar}>
                  <Ionicons name="person" size={14} color={Theme.colors.white} />
                </View>
                <View>
                  <Text style={styles.recommendedText}>Recommended by</Text>
                  <Text style={styles.recommenderName}>{ref.recommendedBy}</Text>
                </View>
              </View>

              <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                  <Ionicons name="star" size={16} color={Theme.colors.warning} />
                  <Text style={styles.statText}>{ref.rating}</Text>
                </View>
                <View style={styles.statItem}>
                  <Ionicons name="heart-outline" size={18} color={Theme.colors.textSecondary} />
                  <Text style={styles.statText}>{ref.likes}</Text>
                </View>
                <View style={styles.statItem}>
                  <Ionicons name="chatbubble-outline" size={16} color={Theme.colors.textSecondary} />
                  <Text style={styles.statText}>{ref.comments}</Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate('AddReference')}
      >
        <Ionicons name="add" size={32} color={Theme.colors.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  categoriesContainer: {
    paddingHorizontal: Theme.spacing.m,
    paddingVertical: Theme.spacing.s,
  },
  categoryTab: {
    paddingHorizontal: Theme.spacing.m,
    paddingVertical: Theme.spacing.s,
    borderRadius: Theme.radius.round,
    marginRight: Theme.spacing.s,
    backgroundColor: Theme.colors.background,
  },
  categoryTabActive: {
    backgroundColor: Theme.colors.primary,
  },
  categoryText: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: Theme.colors.white,
  },
  listContainer: {
    padding: Theme.spacing.m,
    paddingBottom: 80, // Space for FAB
  },
  card: {
    backgroundColor: Theme.colors.card,
    borderRadius: Theme.radius.large,
    padding: Theme.spacing.m,
    marginBottom: Theme.spacing.m,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.m,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: Theme.radius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.s,
  },
  headerText: {
    flex: 1,
  },
  name: {
    ...Theme.typography.h3,
  },
  role: {
    ...Theme.typography.caption,
  },
  quoteText: {
    ...Theme.typography.body,
    lineHeight: 22,
    marginBottom: Theme.spacing.m,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: Theme.spacing.m,
  },
  tagWrap: {
    backgroundColor: '#E0E0E0',
    paddingHorizontal: Theme.spacing.s,
    paddingVertical: Theme.spacing.xs,
    borderRadius: Theme.radius.round,
    marginRight: Theme.spacing.s,
    marginBottom: Theme.spacing.xs,
  },
  tagText: {
    ...Theme.typography.caption,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: Theme.colors.border,
    marginBottom: Theme.spacing.m,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recommenderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  smallAvatar: {
    width: 24,
    height: 24,
    borderRadius: Theme.radius.round,
    backgroundColor: '#607D8B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.xs,
  },
  recommendedText: {
    ...Theme.typography.caption,
    fontSize: 10,
  },
  recommenderName: {
    ...Theme.typography.caption,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: Theme.spacing.m,
  },
  statText: {
    ...Theme.typography.caption,
    fontWeight: '600',
    marginLeft: 4,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: Theme.colors.primary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  }
});
