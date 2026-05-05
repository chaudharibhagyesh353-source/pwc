import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../constants/Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Header({ title, showBack, onBack, rightIcon, onRightPress, subtitle }) {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        {showBack ? (
          <TouchableOpacity onPress={onBack} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={24} color={Theme.colors.text} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="menu" size={24} color={Theme.colors.text} />
          </TouchableOpacity>
        )}
        
        <View style={styles.titleContainer}>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          <Text style={[styles.title, showBack && { marginLeft: Theme.spacing.s }]}>{title}</Text>
        </View>

        {rightIcon ? (
          <TouchableOpacity onPress={onRightPress} style={styles.iconButton}>
            <Ionicons name={rightIcon} size={24} color={Theme.colors.text} />
          </TouchableOpacity>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Theme.colors.primary,
    paddingBottom: Theme.spacing.m,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.m,
  },
  iconButton: {
    padding: Theme.spacing.xs,
  },
  titleContainer: {
    flex: 1,
    marginLeft: Theme.spacing.s,
  },
  title: {
    ...Theme.typography.h2,
    color: Theme.colors.text,
  },
  subtitle: {
    ...Theme.typography.body,
    color: Theme.colors.text,
    marginBottom: 2,
  },
  placeholder: {
    width: 32,
  }
});
