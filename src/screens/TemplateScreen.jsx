import { View, Text, Pressable, ScrollView, TouchableOpacity } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import styles from '../style/style';
import TemplateCards from '../components/TemplateCards';
import { useNavigation } from '@react-navigation/native';
import BannerAdComponent from '../components/BannerAdComponent';

const TemplateScreen = () => {
   const navigation = useNavigation();
  const ResumeTemplates = [
    {
      type: 'ats',
      icon: 'work-outline',
      title: 'ATS Friendly',
      details: 'Optimized for applicant tracking systems (ATS) to ensure your resume is easily readable by recruiters.',
    },
    {
      type: 'europass',
      icon: 'euro-symbol',
      title: 'European CV',
      details: 'Standardized European CV format, widely recognized across Europe and suitable for international applications.',
    },
    {
      type: 'modern',
      icon: 'dashboard',
      title: 'Modern',
      details: 'Clean and contemporary layout with sections highlighted for clarity and visual appeal.',
    },
    {
       type: 'creative',
      icon: 'palette',
      title: 'Creative',
      details: 'Visually striking design for creative industries, includes colors, graphics, and innovative layouts.',
    },
    {
      type: 'professional',
      icon: 'account-tie',
      title: 'Professional',
      details: 'Formal and elegant layout suitable for corporate positions and traditional industries.',
    },
  ];

  return (
    <View style={{ flex: 1, position: 'relative' }}>
      <View style={styles.headerContainer}>
        <Pressable
        onPress={()=>navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={24} color="#111827" />
        </Pressable>
        <Text style={styles.headerTitle}>Choose Resume Template</Text>
      </View>


      {/* Scrollable content */}
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {ResumeTemplates.map((item, index) => (
          <TemplateCards
            key={index}
            iconName={item.icon}
            title={item.title}
            details={item.details}
            onPress={() =>
              navigation.navigate('selectCVScreen',{
                 type: item.type,
              })
            }
          />
        ))}
        <BannerAdComponent/>
      </ScrollView>
    </View>
  );
};

export default TemplateScreen;
