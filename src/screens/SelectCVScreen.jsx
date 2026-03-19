
// import { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   Pressable,
//   TouchableOpacity,
//   ScrollView,
//   ActivityIndicator,
//   Image,
// } from 'react-native';
// import styles from '../style/style';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import SelectCVCard from '../components/SelectCVCard';
// import { useNavigation, useRoute } from '@react-navigation/native';
// import Error from '../components/Error';
// import { url } from '../constant/constant';
// import BannerAdComponent from '../components/BannerAdComponent';

// const SelectCVScreen = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const { type } = route.params; // 'ats' | 'modern' | 'europass' | etc.

//   const [cvData, setCvData] = useState([]);
//   const [selectedTemplate, setSelectedTemplate] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     fetchCvTemplates();
//   }, []);

//   const fetchCvTemplates = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       const response = await fetch(
//         `${url}api/cv/templates?type=${type}`
//       );

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || 'Failed to fetch CV templates');
//       }

//       const result = await response.json();
      
      
//       setCvData(result.data);
//     } catch (err) {
//       console.error('Error:', err);
//       setError(err.message || 'Unable to load templates. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Show loading
//   if (loading) {
//     return (
//       <View style={{ flex: 1 }}>
//         <View style={styles.headerContainer}>
//           <Pressable onPress={() => navigation.goBack()}>
//             <MaterialIcons name="arrow-back" size={24} color="#111827" />
//           </Pressable>
//           <Text style={styles.headerTitle}>Choose CV</Text>
//           <View style={{ width: 24 }} />
//         </View>
//         <View style={styles.activityIndicator}>
//           <ActivityIndicator size="large" color="#06CFF9" />
//         </View>
//       </View>
//     );
//   }

//   // Show error
//   if (error) {
//     return (
//       <View style={{ flex: 1 }}>
//         <View style={styles.headerContainer}>
//           <Pressable onPress={() => navigation.goBack()}>
//             <MaterialIcons name="arrow-back" size={24} color="#111827" />
//           </Pressable>
//           <Text style={styles.headerTitle}>Choose CV</Text>
//           <View style={{ width: 24 }} />
//         </View>
//         <Error message={error} onRetry={fetchCvTemplates} />
//       </View>
//     );
//   }

//   // Show templates
//   return (
//     <View style={{ flex: 1, position: 'relative' }}>
//       <View style={styles.headerContainer}>
//         <Pressable onPress={() => navigation.goBack()}>
//           <MaterialIcons name="arrow-back" size={24} color="#111827" />
//         </Pressable>
//         <Text style={styles.headerTitle}>Choose CV</Text>
//         <View style={{ width: 24 }} />
//       </View>


//       <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
//         <View style={styles.rowWrap}>
//           {cvData.map((item,index) => (
//             <View key={item.id} style={{ width: '48%', marginBottom: 8 }}>
//               <SelectCVCard
//                 image={{ uri: `${url}${item.image}` }}
//                 name={index+1}
//                 selected={selectedTemplate?.id === item.id}
//                 onPress={() => setSelectedTemplate(item)}
//               />
//             </View>
//           ))}
//         </View>
//                <BannerAdComponent/>
//       </ScrollView>

//       <View
//         style={[
//           styles.footer,
//           { position: 'absolute', bottom: 0, left: 0, right: 0 },
//         ]}
//       >
       
//         <TouchableOpacity
//           style={[
//             styles.footerButton,
//             !selectedTemplate && { opacity: 0.5 },
//           ]}
//           disabled={!selectedTemplate}
//           onPress={() =>
//             navigation.navigate('selectSection', {
//               templateKey: selectedTemplate.templateKey,
//               type, // ✅ Pass 'type' so SelectSections knows if it's ATS
//             })
//           }
//         >
//           <Text style={styles.footerButtonText}>Continue</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// export default SelectCVScreen;

import React, {useState} from 'react';
import {
  View,
  Text,
  Pressable,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useNavigation, useRoute} from '@react-navigation/native';

import styles from '../style/style';
import SelectCVCard from '../components/SelectCVCard';
import BannerAdComponent from '../components/BannerAdComponent';
import {getTemplatesByType} from '../cv/templateRegistry';

const SelectCVScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {type} = route.params; // 'ats' | 'modern' | 'creative' | etc.

  // Load templates for this type locally — no fetch, no loading state needed
  const cvData = getTemplatesByType(type);

  const [selectedTemplate, setSelectedTemplate] = useState(null);

  // ── Empty state — type has no templates yet ───────────────────────────────
  if (cvData.length === 0) {
    return (
      <View style={{flex: 1}}>
        <View style={styles.headerContainer}>
          <Pressable onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={24} color="#111827" />
          </Pressable>
          <Text style={styles.headerTitle}>Choose CV</Text>
          <View style={{width: 24}} />
        </View>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <MaterialIcons name="hourglass-empty" size={48} color="#d1d5db" />
          <Text style={{color: '#6b7280', marginTop: 12, fontSize: 15}}>
            No templates available for this type yet.
          </Text>
        </View>
      </View>
    );
  }

  // ── Main render ───────────────────────────────────────────────────────────
  return (
    <View style={{flex: 1, position: 'relative'}}>

      {/* Header */}
      <View style={styles.headerContainer}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#111827" />
        </Pressable>
        <Text style={styles.headerTitle}>Choose CV</Text>
        <View style={{width: 24}} />
      </View>

      {/* Template Grid */}
      <ScrollView contentContainerStyle={{padding: 16, paddingBottom: 120}}>
        <View style={styles.rowWrap}>
          {cvData.map((item, index) => (
            <View key={item.id} style={{width: '48%', marginBottom: 8}}>
              <SelectCVCard
                image={item.image}          // local require() — no uri wrapper needed
                name={index + 1}
                selected={selectedTemplate?.id === item.id}
                onPress={() => setSelectedTemplate(item)}
              />
            </View>
          ))}
        </View>

        <BannerAdComponent />
      </ScrollView>

      {/* Footer */}
      <View
        style={[
          styles.footer,
          {position: 'absolute', bottom: 0, left: 0, right: 0},
        ]}>
        <TouchableOpacity
          style={[styles.footerButton, !selectedTemplate && {opacity: 0.5}]}
          disabled={!selectedTemplate}
          onPress={() =>
            navigation.navigate('selectSection', {
              templateKey: selectedTemplate.templateKey,
              type,
            })
          }>
          <Text style={styles.footerButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
};

export default SelectCVScreen;