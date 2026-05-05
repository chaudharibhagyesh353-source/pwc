import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, ImageBackground } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../constants/Theme';
import Header from '../components/Header';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Header 
        subtitle="Good morning!" 
        title="Akshay Bansode" 
        rightIcon="notifications-outline" 
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Top Background Curve */}
        <View style={styles.topCurveBackground} />
        
        <View style={styles.content}>
          {/* Banner Card */}
          <View style={styles.bannerCard}>
            <ImageBackground 
              source={require('../assets/banner.png')} 
              style={styles.bannerBackground}
              imageStyle={styles.bannerImageStyle}
            >
              <View style={styles.bannerOverlay}>
                <View style={styles.bannerTextContainer}>
                  <View style={styles.speechBubble}>
                    <Text style={styles.bannerQuote}>
                      If you've built something meaningful, your journey deserves to be heard.
                    </Text>
                  </View>
                  <View style={styles.bannerFooter}>
                    <Text style={styles.bannerName}>Adv. Nira Dhadge</Text>
                    <Text style={styles.bannerRole}>Founder, Pune Women's Club</Text>
                  </View>
                </View>
                <View style={styles.bannerRight}>
                  <View style={styles.joinDateContainer}>
                    <Text style={styles.joinText}>JOIN US</Text>
                    <Text style={styles.dateText}>02 MAY</Text>
                  </View>
                  {/* QR Placeholder can remain an icon as before or change */}
                  <View style={styles.qrCodePlaceholder}>
                    <Ionicons name="qr-code-outline" size={40} color={Theme.colors.text} />
                  </View>
                  <Text style={[styles.youtubeText, { color: 'white', backgroundColor: 'rgba(0,0,0,0.5)', padding: 2 }]}>@punewomensclub</Text>
                </View>
              </View>
            </ImageBackground>
          </View>

          {/* Explore Section */}
          <Text style={styles.sectionTitle}>Explore</Text>
          <View style={styles.exploreGrid}>
            <TouchableOpacity 
              style={styles.exploreCard}
              onPress={() => navigation.navigate('1:1')}
            >
              <View style={[styles.iconContainer, { backgroundColor: Theme.colors.primary }]}>
                <Ionicons name="calendar" size={24} color={Theme.colors.white} />
              </View>
              <Text style={styles.exploreCardTitle}>Schedule 1:1</Text>
              <Text style={styles.exploreCardDesc}>Plan meaningful business meetings</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.exploreCard}
              onPress={() => navigation.navigate('Reference')}
            >
              <View style={[styles.iconContainer, { backgroundColor: Theme.colors.primary }]}>
                <Ionicons name="book" size={24} color={Theme.colors.white} />
              </View>
              <Text style={styles.exploreCardTitle}>Add Reference</Text>
              <Text style={styles.exploreCardDesc}>Recommend reliable members easily</Text>
            </TouchableOpacity>
          </View>

          {/* Upcoming Meetings Section */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Meetings</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.meetingCard}>
            <View style={styles.meetingAvatarPlaceholder}>
              <Ionicons name="person" size={24} color={Theme.colors.white} />
            </View>
            <View style={styles.meetingInfo}>
              <Text style={styles.meetingTitle}>Marketing Strategy</Text>
              <Text style={styles.meetingSubtitle}>Priya Deskmukh</Text>
              <Text style={styles.meetingDate}>Apr 10 at 10:00 AM</Text>
            </View>
          </View>

          <View style={styles.meetingCard}>
            <View style={[styles.meetingAvatarPlaceholder, { backgroundColor: '#673AB7' }]}>
              <Ionicons name="person" size={24} color={Theme.colors.white} />
            </View>
            <View style={styles.meetingInfo}>
              <Text style={styles.meetingTitle}>Creative Studio</Text>
              <Text style={styles.meetingSubtitle}>Amit Gaikwad</Text>
              <Text style={styles.meetingDate}>Apr 10 at 10:00 AM</Text>
            </View>
          </View>

          <View style={{ height: Theme.spacing.xxl }} />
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
  topCurveBackground: {
    backgroundColor: Theme.colors.primary,
    height: 100,
    width: '100%',
    position: 'absolute',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  content: {
    padding: Theme.spacing.m,
  },
  bannerCard: {
    backgroundColor: Theme.colors.primaryLight,
    borderRadius: Theme.radius.large,
    marginBottom: Theme.spacing.xl,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    height: 180,
  },
  bannerBackground: {
    flex: 1,
    justifyContent: 'center',
  },
  bannerImageStyle: {
    borderRadius: Theme.radius.large,
  },
  bannerOverlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: Theme.radius.large,
    padding: Theme.spacing.m,
  },
  bannerTextContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  speechBubble: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: Theme.spacing.s,
    borderRadius: Theme.radius.medium,
    borderBottomLeftRadius: 0,
    alignSelf: 'flex-start',
  },
  bannerQuote: {
    ...Theme.typography.caption,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  bannerFooter: {
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: 6,
    borderRadius: Theme.radius.small,
    alignSelf: 'flex-start',
  },
  bannerName: {
    ...Theme.typography.body,
    fontWeight: 'bold',
  },
  bannerRole: {
    ...Theme.typography.caption,
    fontSize: 10,
  },
  bannerRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginLeft: Theme.spacing.s,
  },
  joinDateContainer: {
    backgroundColor: Theme.colors.white,
    padding: Theme.spacing.xs,
    borderRadius: Theme.radius.small,
    alignItems: 'center',
  },
  joinText: {
    ...Theme.typography.caption,
    fontSize: 10,
    fontWeight: 'bold',
    color: Theme.colors.primary,
  },
  dateText: {
    ...Theme.typography.h2,
    color: Theme.colors.primary,
  },
  qrCodePlaceholder: {
    backgroundColor: Theme.colors.white,
    padding: Theme.spacing.s,
    borderRadius: Theme.radius.small,
    marginVertical: Theme.spacing.s,
  },
  youtubeText: {
    ...Theme.typography.caption,
    fontSize: 10,
    fontWeight: 'bold',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.m,
  },
  sectionTitle: {
    ...Theme.typography.h2,
    marginBottom: Theme.spacing.m,
  },
  viewAllText: {
    ...Theme.typography.body,
    color: Theme.colors.primary,
    fontWeight: '600',
    marginBottom: Theme.spacing.m,
  },
  exploreGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.xl,
  },
  exploreCard: {
    flex: 1,
    backgroundColor: Theme.colors.card,
    borderRadius: Theme.radius.large,
    padding: Theme.spacing.m,
    marginHorizontal: Theme.spacing.xs,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: Theme.radius.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.m,
  },
  exploreCardTitle: {
    ...Theme.typography.h3,
    marginBottom: Theme.spacing.xs,
  },
  exploreCardDesc: {
    ...Theme.typography.caption,
  },
  meetingCard: {
    flexDirection: 'row',
    backgroundColor: Theme.colors.card,
    borderRadius: Theme.radius.large,
    padding: Theme.spacing.m,
    marginBottom: Theme.spacing.s,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  meetingAvatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: Theme.radius.round,
    backgroundColor: '#00BCD4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.m,
  },
  meetingInfo: {
    flex: 1,
  },
  meetingTitle: {
    ...Theme.typography.h3,
  },
  meetingSubtitle: {
    ...Theme.typography.body,
    color: Theme.colors.textSecondary,
    marginBottom: 4,
  },
  meetingDate: {
    ...Theme.typography.caption,
    color: Theme.colors.primaryDark,
    fontWeight: '600',
  },
});
