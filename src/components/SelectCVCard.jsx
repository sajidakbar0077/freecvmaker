// components/SelectCVCard.js
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import styles from '../style/style';

const SelectCVCard = ({ image, name, selected, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.Cvcard, selected && styles.CvselectedCard]}
    >
      <View style={styles.CvimageContainer}>
        <Image source={image} style={styles.Cvimage} resizeMode="cover" />
      </View>

      <Text style={styles.Cvtitle} numberOfLines={1} ellipsizeMode="tail">{name<10&&"0"}{name}</Text>
    </TouchableOpacity>
  );
};


export default SelectCVCard;