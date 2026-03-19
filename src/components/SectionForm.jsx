import React from 'react';
import { View, Text, TextInput } from 'react-native';
import styles from '../style/style';

const SectionForm = ({ fields, data, onChange, errors = {} }) => {
  return (
    <View style={{ marginTop: 10 }}>
      {fields.map(field => (
        <View key={field.key} style={{ marginBottom: 12 }}>
          <Text style={{ fontWeight: '600', marginBottom: 4 }}>{field.label}</Text>
          <TextInput
            style={[
              styles.input,
              errors[field.key] ? { borderColor: '#ef4444' } : {},
              { minHeight: field.multiline ? 60 : 40, textAlignVertical: field.multiline ? 'top' : 'center' },
            ]}
            multiline={field.multiline}
            value={data[field.key] || ''}
            onChangeText={text => onChange(field.key, text)}
            placeholder={field.placeholder || `Enter ${field.label.replace(/\(optional\)/g, '').trim()}`}
            placeholderTextColor="#9ca3af"
          />
          {errors[field.key] && (
            <Text style={{ color: '#ef4444', marginTop: 4 }}>{errors[field.key]}</Text>
          )}
        </View>
      ))}
    </View>
  );
};

export default SectionForm;
