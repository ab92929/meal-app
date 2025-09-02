import React from 'react';
import { View, Text, StyleSheet, Switch, Platform } from 'react-native';
import { MapPin, Shield, AlertCircle } from 'lucide-react-native';
import { Colors } from '@/constants/colors';

interface LocationSharingToggleProps {
  isEnabled: boolean;
  isLoading: boolean;
  onToggle: (enabled: boolean) => void;
  title: string;
  description: string;
  userType: 'customer' | 'rider';
}

export default function LocationSharingToggle({
  isEnabled,
  isLoading,
  onToggle,
  title,
  description,
  userType,
}: LocationSharingToggleProps) {
  const getIcon = () => {
    if (userType === 'rider') {
      return <MapPin size={24} color={isEnabled ? Colors.primary : Colors.textSecondary} />;
    }
    return <Shield size={24} color={isEnabled ? Colors.primary : Colors.textSecondary} />;
  };

  const getStatusColor = () => {
    if (isLoading) return Colors.textSecondary;
    return isEnabled ? Colors.primary : Colors.textSecondary;
  };

  const getStatusText = () => {
    if (isLoading) return 'Updating...';
    return isEnabled ? 'Sharing Location' : 'Location Sharing Off';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          {getIcon()}
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
          <View style={styles.statusContainer}>
            <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
            <Text style={[styles.statusText, { color: getStatusColor() }]}>
              {getStatusText()}
            </Text>
          </View>
        </View>
        <View style={styles.switchContainer}>
          <Switch
            value={isEnabled}
            onValueChange={onToggle}
            disabled={isLoading}
            trackColor={{ 
              false: Colors.background, 
              true: Platform.OS === 'ios' ? Colors.primary : Colors.primary 
            }}
            thumbColor={Platform.OS === 'ios' ? Colors.white : (isEnabled ? Colors.white : Colors.textSecondary)}
            ios_backgroundColor={Colors.background}
          />
        </View>
      </View>
      
      {userType === 'customer' && (
        <View style={styles.privacyNote}>
          <AlertCircle size={16} color={Colors.textSecondary} />
          <Text style={styles.privacyText}>
            Your location is only shared with the assigned rider during active deliveries
          </Text>
        </View>
      )}
      
      {userType === 'rider' && (
        <View style={styles.privacyNote}>
          <AlertCircle size={16} color={Colors.textSecondary} />
          <Text style={styles.privacyText}>
            Your location is shared with customers and admin during active deliveries
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconContainer: {
    padding: 8,
    backgroundColor: Colors.background,
    borderRadius: 8,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  switchContainer: {
    paddingTop: 4,
  },
  privacyNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.background,
  },
  privacyText: {
    flex: 1,
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
});