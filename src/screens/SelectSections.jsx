import {
  View,
  Text,
  ScrollView,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import SelectionCard from '../components/SelectionCards';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import styles from '../style/style';
import { useNavigation, useRoute } from '@react-navigation/native';

const cards = [
  { title: 'Personal Information', details: 'Contact Details, Address, And Basic Information', icon: 'person' },
  { title: 'Professional Summary', details: 'Brief Overview Of Your Experience And Career Highlights', icon: 'description' },
  { title: 'Education', details: 'School, College, And University Details', icon: 'school' },
  { title: 'Skills', details: 'Technical Skills And Soft Skills', icon: 'build' },
  { title: 'Work Experience', details: 'Previous Jobs, Roles, And Responsibilities', icon: 'business-center' },
  { title: 'Internships', details: 'Internship Roles And Training Experience', icon: 'work-outline' },
  { title: 'Projects', details: 'Projects You Have Worked On', icon: 'folder' },
  { title: 'Certifications', details: 'Certificates, Courses, And Trainings', icon: 'card-membership' },
  { title: 'Achievements', details: 'Awards, Achievements, And Recognitions', icon: 'emoji-events' },
  { title: 'Volunteer Experience', details: 'Community Service And Volunteering Work', icon: 'volunteer-activism' },
  { title: 'Languages', details: 'Languages You Speak And Proficiency Level', icon: 'language' },
  { title: 'Interests', details: 'Personal Interests And Activities', icon: 'interests' },
  { title: 'Career Objective', details: 'Your Career Goals And Aspirations', icon: 'flag' },
  { title: 'Publications', details: 'Research Papers, Articles, Or Blogs', icon: 'menu-book' },
  { title: 'Job Preferences', details: 'Preferred Role, Location, And Work Type', icon: 'tune' },
  { title: 'References', details: 'Professional References (Optional)', icon: 'contacts' },
];

const SelectSections = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { templateKey, type } = route.params;

  const [selectedSections, setSelectedSections] = useState([]);

  const isAts = type === 'ats';
  const isDisabled = selectedSections.length === 0;

  const toggleSection = section => {
    setSelectedSections(prev => {
      const exists = prev.some(s => s.title === section.title);
      return exists
        ? prev.filter(s => s.title !== section.title)
        : [...prev, section];
    });
  };

  return (
    <View style={{ flex: 1, position: 'relative' }}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#111827" />
        </Pressable>
        <Text style={styles.headerTitle}>Select Sections</Text>
      </View>

      {/* ATS Notice Banner */}
      {isAts && (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#eff6ff',
            borderLeftWidth: 4,
            borderLeftColor: '#3b82f6',
            marginHorizontal: 16,
            marginTop: 12,
            marginBottom: 4,
            borderRadius: 8,
            padding: 12,
            gap: 8,
          }}>
          <MaterialIcons name="info-outline" size={20} color="#3b82f6" />
          <Text style={{ flex: 1, color: '#1d4ed8', fontSize: 13, lineHeight: 18 }}>
            Photo is not included in ATS CVs — recruiters' systems work best without images.
          </Text>
        </View>
      )}

      {/* Section Cards */}
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {cards.map((card) => {
          const isSelected = selectedSections.some(s => s.title === card.title);
          return (
            <SelectionCard
              key={card.title}
              title={card.title}
              details={card.details}
              iconName={card.icon}
              isSelected={isSelected} // ✅ Pass isSelected from parent
              onPress={() => toggleSection(card)}
            />
          );
        })}
      </ScrollView>

      {/* Footer Button */}
      <View style={[styles.footer, { position: 'absolute', bottom: 0, left: 0, right: 0 }]}>
        <TouchableOpacity
          disabled={isDisabled}
          style={[styles.footerButton, isDisabled && { opacity: 0.3 }]}
          onPress={() => {
            const snapshot = [...selectedSections];
            setSelectedSections([]);
            navigation.navigate('selectedSections', {
              selectedSections: snapshot,
              templateKey,
              type,
            });
          }}>
          <Text style={styles.footerButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SelectSections;