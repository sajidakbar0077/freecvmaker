import React from 'react';
import { View, Text, Pressable } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import styles from '../style/style';

const SelectionCard = ({ title, details, iconName, onPress, isSelected }) => {
  return (
    <Pressable
      onPress={onPress} // ✅ Single press handler
      style={[styles.card, isSelected && styles.cardChecked]}
    >
      <View style={styles.iconContainer}>
        <View style={styles.iconCircle}>
          <MaterialIcons name={iconName} size={24} color='#01D3F8' />
        </View>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.detailText}>{details}</Text>
      </View>

      <View style={styles.checkboxContainer}>
        <View style={[styles.box, isSelected && styles.checkedBox]}>
          {isSelected && <Text style={styles.tick}>✓</Text>}
        </View>
      </View>
    </Pressable>
  );
};

export default SelectionCard;