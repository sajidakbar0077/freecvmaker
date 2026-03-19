// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   KeyboardAvoidingView,
//   Platform,
//   StyleSheet,
//   Image,
//   PermissionsAndroid,
//   Alert,
//   ActivityIndicator,
// } from 'react-native';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import {useNavigation, useRoute} from '@react-navigation/native';
// import ImagePicker from 'react-native-image-crop-picker';
// import RNFS from 'react-native-fs';
// import {Buffer} from 'buffer';

// import styles from '../style/style';
// import {sectionInputConfig} from '../data/sectionInputConfig';
// import SectionForm from '../components/SectionForm';
// import GeneratingLoader from '../components/GeneratingLoader';
// import Error from '../components/Error';
// import { url } from '../constant/constant';
// import InterstitialManager from '../ads/InterstitialManager';

// const multiEntrySections = [
//   'Education',
//   'Skills',
//   'Work Experience',
//   'Projects',
//   'Certifications',
//   'Languages',
//   'References',
// ];

// const requiredFields = {
//   'Personal Information': ['firstName', 'title', 'email', 'phone', 'address'],
//   'Professional Summary': ['summary'],
//   'Career Objective': ['objective'],
//   Education: ['degree', 'field', 'institution', 'grade', 'startYear', 'endYear'],
//   Skills: ['skill'],
//   'Work Experience': ['jobTitle', 'company', 'startDate', 'endDate', 'description'],
//   Projects: ['projectName', 'tech', 'description'],
//   Certifications: ['certificate', 'year'],
//   Languages: ['language', 'level'],
//   References: ['name', 'contact'],
// };

// // ─── Request ALL permissions image-crop-picker needs ────────────────────────
// const requestAndroidPermission = async () => {
//   if (Platform.OS !== 'android') return true;

//   try {
//     const androidVersion = parseInt(Platform.Version, 10);
//     const permissionsToRequest = [];

//     if (androidVersion >= 33) {
//       permissionsToRequest.push(PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES);
//     } else {
//       permissionsToRequest.push(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE);
//     }
//     permissionsToRequest.push(PermissionsAndroid.PERMISSIONS.CAMERA);

//     const results = await PermissionsAndroid.requestMultiple(permissionsToRequest);
//     return Object.values(results).every(
//       v => v === PermissionsAndroid.RESULTS.GRANTED,
//     );
//   } catch (err) {
//     console.warn('Permission error:', err);
//     return false;
//   }
// };

// const SelectedSectionsScreen = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const {selectedSections = [], templateKey, type} = route.params;

//   const isAts = type === 'ats';

//   const initialFormData = {};
//   const initialErrors = {};
//   selectedSections.forEach(section => {
//     initialFormData[section.title] = [{}];
//     initialErrors[section.title] = [{}];
//   });

//   const [formData, setFormData] = useState(initialFormData);
//   const [errors, setErrors] = useState(initialErrors);
//   const [loading, setLoading] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const [error, setError] = useState(null);

//   // ✅ Store photo as {uri, type, name} object — NOT base64
//   const [photoFile, setPhotoFile] = useState(null);

//   const updateField = (section, index, key, value) => {
//     setFormData(prev => {
//       const data = [...(prev[section] || [])];
//       data[index] = {...data[index], [key]: value};
//       return {...prev, [section]: data};
//     });
//     setErrors(prev => {
//       const sectionErrors = [...(prev[section] || [])];
//       if (!sectionErrors[index]) sectionErrors[index] = {};
//       sectionErrors[index][key] = '';
//       return {...prev, [section]: sectionErrors};
//     });
//   };

//   const addCard = section => {
//     setFormData(prev => ({...prev, [section]: [...(prev[section] || []), {}]}));
//     setErrors(prev => ({...prev, [section]: [...(prev[section] || []), {}]}));
//   };

//   const deleteCard = (section, index) => {
//     setFormData(prev => {
//       const data = [...(prev[section] || [])];
//       data.splice(index, 1);
//       return {...prev, [section]: data.length ? data : [{}]};
//     });
//     setErrors(prev => {
//       const data = [...(prev[section] || [])];
//       data.splice(index, 1);
//       return {...prev, [section]: data.length ? data : [{}]};
//     });
//   };

//   // ─── Photo picker ───────────────────────────────────────────────────────────
//   const handlePickPhoto = async (sectionTitle, index) => {
//     const granted = await requestAndroidPermission();
//     if (!granted) {
//       Alert.alert(
//         'Permission Required',
//         'Please go to Settings → Apps → FreeCVMaker → Permissions and enable Camera and Storage.',
//       );
//       return;
//     }

//     try {
//       const image = await ImagePicker.openPicker({
//         width: 300,
//         height: 300,
//         cropping: true,
//         cropperCircleOverlay: true,
//         includeBase64: false, // ✅ we only need the file path now
//         mediaType: 'photo',
//         compressImageQuality: 0.8,
//       });

//       // ✅ Store as file object for FormData upload
//       const photo = {
//         uri: image.path,
//         type: image.mime,
//         name: `photo_${Date.now()}.jpg`,
//       };

//       setPhotoFile(photo);
//       // Also store uri in formData just for preview
//       updateField(sectionTitle, index, 'photo', image.path);

//     } catch (err) {
//       console.log('Picker error code:', err?.code);
//       console.log('Picker error message:', err?.message);

//       if (err?.code === 'E_PICKER_CANCELLED') return;

//       Alert.alert(
//         'Error: ' + (err?.code || 'UNKNOWN'),
//         err?.message || 'Could not open photo picker.',
//       );
//     }
//   };

//   const validateForm = () => {
//     let valid = true;
//     const newErrors = {};
//     selectedSections.forEach(section => {
//       const entries = formData[section.title] || [{}];
//       newErrors[section.title] = [];
//       entries.forEach(entry => {
//         const entryErrors = {};
//         const required = requiredFields[section.title] || [];
//         required.forEach(field => {
//           if (!entry[field] || entry[field].trim() === '') {
//             entryErrors[field] = `${field} is required`;
//             valid = false;
//           }
//         });
//         newErrors[section.title].push(entryErrors);
//       });
//     });
//     setErrors(newErrors);
//     return valid;
//   };

//   // ─── Generate CV ─────────────────────────────────────────────────────────────
//   const handleFinish = async () => {
//     if (!validateForm()) return;

//     setLoading(true);
//     InterstitialManager.showAd(async()=>{
//     setProgress(0);
//     setError(null);

//     const progressInterval = setInterval(() => {
//       setProgress(prev => (prev >= 90 ? 90 : prev + 10));
//     }, 300);

//     try {
//       // ✅ Use FormData instead of JSON to support file upload
//       const data = new FormData();
//       data.append('templateKey', `${type}/${templateKey}`);

      

//       // ✅ Remove photo uri from formData before sending
//       // (photo is sent separately as a file)
//       const cleanFormData = JSON.parse(JSON.stringify(formData));
//       if (cleanFormData['Personal Information']?.[0]?.photo) {
//         delete cleanFormData['Personal Information'][0].photo;
//       }
//       data.append('formData', JSON.stringify(cleanFormData));

//       // ✅ Attach photo file if user uploaded one
//       if (photoFile) {
//         data.append('photo', photoFile);
//       }

//       const response = await fetch(`${url}api/cv/create`, {
//         method: 'POST',
//         body: data,
//         // ✅ Do NOT set Content-Type header — fetch sets it automatically
//         // with the correct multipart boundary when using FormData
//       });

//       if (!response.ok) {
//         const responseData = await response.json();
//         throw new Error(responseData.message || 'Failed to generate CV');
//       }

//       setProgress(100);
//       clearInterval(progressInterval);

//       const arrayBuffer = await response.arrayBuffer();
//       const base64Data = Buffer.from(arrayBuffer).toString('base64');

//       const filePath = `${RNFS.DocumentDirectoryPath}/cv.pdf`;
//       await RNFS.writeFile(filePath, base64Data, 'base64');

//       setTimeout(() => {
//         navigation.replace('previewScreen', {pdfUri: `file://${filePath}`});
//       }, 500);

//     } catch (err) {
//       clearInterval(progressInterval);
//       setError(err.message || 'Failed to generate CV. Please try again.');
//     } finally {
//       setTimeout(() => {
//         setLoading(false);
//         setProgress(0);
//       }, 500);
//     }
//     })
//   };

//   if (error) {
//     return (
//       <View style={{flex: 1}}>
//         <View style={styles.headerContainer}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <MaterialIcons name="arrow-back" size={24} color="#111827" />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Fill Sections</Text>
//         </View>
//         <Error message={error} onRetry={handleFinish} />
//       </View>
//     );
//   }

//   return (
//     <View style={{flex: 1}}>
//       <KeyboardAvoidingView
//         style={{flex: 1, backgroundColor: '#f3f4f6'}}
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

//         <View style={styles.headerContainer}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <MaterialIcons name="arrow-back" size={24} color="#111827" />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Fill Sections</Text>
//         </View>

//         <ScrollView
//           contentContainerStyle={{paddingBottom: 150}}
//           keyboardShouldPersistTaps="handled">

//           {selectedSections.map(section => {
//             const config = sectionInputConfig[section.title];
//             if (!config) return null;

//             const entries = formData[section.title] || [{}];
//             const sectionErrors = errors[section.title] || [];
//             const isMulti = multiEntrySections.includes(section.title);

//             const visibleFields = config.fields.filter(
//               f => !(f.isPhotoField && isAts),
//             );
//             const hasPhotoField =
//               !isAts && config.fields.some(f => f.isPhotoField);

//             return (
//               <View key={section.title} style={{padding: 15}}>
//                 <Text style={{fontSize: 18, fontWeight: '700', marginBottom: 10}}>
//                   {section.title}
//                 </Text>

//                 {entries.map((entry, index) => (
//                   <View
//                     key={index}
//                     style={{
//                       backgroundColor: '#fff',
//                       borderRadius: 12,
//                       padding: 15,
//                       marginBottom: 15,
//                       shadowColor: '#000',
//                       shadowOffset: {width: 0, height: 2},
//                       shadowOpacity: 0.1,
//                       shadowRadius: 4,
//                       elevation: 3,
//                       borderWidth: 1,
//                       borderColor: '#e5e7eb',
//                     }}>

//                     {isMulti && visibleFields[0] && entry[visibleFields[0].key] ? (
//                       <Text style={{fontWeight: '700', fontSize: 16, marginBottom: 8}}>
//                         {entry[visibleFields[0].key]}
//                       </Text>
//                     ) : null}

//                     <SectionForm
//                       fields={visibleFields.filter(f => !f.isPhotoField)}
//                       data={entry}
//                       errors={sectionErrors[index]}
//                       onChange={(key, value) =>
//                         updateField(section.title, index, key, value)
//                       }
//                     />

//                     {/* ✅ Photo Picker — hidden for ATS */}
//                     {hasPhotoField && (
//                       <View style={{marginTop: 12}}>
//                         <Text style={photoStyles.label}>
//                           Profile Photo (optional)
//                         </Text>

//                         <TouchableOpacity
//                           onPress={() => handlePickPhoto(section.title, index)}
//                           style={photoStyles.pickerBox}
//                           activeOpacity={0.8}>

//                           {entry.photo ? (
//                             <Image
//                               source={{uri: entry.photo}}
//                               style={photoStyles.avatar}
//                             />
//                           ) : (
//                             <View style={photoStyles.avatarPlaceholder}>
//                               <MaterialIcons name="add-a-photo" size={24} color="#06CFF9" />
//                             </View>
//                           )}

//                           <View style={{flex: 1}}>
//                             <Text style={photoStyles.uploadText}>
//                               {entry.photo ? 'Change Photo' : 'Upload Photo'}
//                             </Text>
//                             <Text style={photoStyles.subText}>
//                               {entry.photo
//                                 ? 'Tap to pick a different photo'
//                                 : 'Tap to pick & crop from gallery'}
//                             </Text>
//                           </View>

//                           {entry.photo && (
//                             <TouchableOpacity
//                               onPress={() => {
//                                 updateField(section.title, index, 'photo', null);
//                                 setPhotoFile(null);
//                               }}
//                               hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}>
//                               <MaterialIcons name="close" size={20} color="#ef4444" />
//                             </TouchableOpacity>
//                           )}
//                         </TouchableOpacity>
//                       </View>
//                     )}

//                     {isMulti && (
//                       <View style={{flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10}}>
//                         <TouchableOpacity
//                           onPress={() => deleteCard(section.title, index)}
//                           style={{marginRight: 10}}>
//                           <MaterialIcons name="delete" size={24} color="#ef4444" />
//                         </TouchableOpacity>
//                         {index === entries.length - 1 && (
//                           <TouchableOpacity onPress={() => addCard(section.title)}>
//                             <MaterialIcons name="add-circle" size={28} color="#06CFF9" />
//                           </TouchableOpacity>
//                         )}
//                       </View>
//                     )}
//                   </View>
//                 ))}
//               </View>
//             );
//           })}
//         </ScrollView>

//         <View style={[styles.footer, {position: 'absolute', bottom: 0, left: 0, right: 0}]}>
//           <TouchableOpacity style={styles.footerButton} onPress={handleFinish} disabled={loading}>
//             <Text style={styles.footerButtonText}>Generate CV</Text>
//             {loading&&<ActivityIndicator size={"small"} color={"white"}/>}
//           </TouchableOpacity>
//         </View>
//       </KeyboardAvoidingView>

//       {loading && (
//         <View style={loaderStyles.overlay}>
//           <GeneratingLoader progress={progress} />
//         </View>
//       )}
//     </View>
//   );
// };

// const photoStyles = StyleSheet.create({
//   label: {fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8},
//   pickerBox: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1.5,
//     borderColor: '#06CFF9',
//     borderStyle: 'dashed',
//     borderRadius: 10,
//     padding: 12,
//     backgroundColor: '#f0fdff',
//     gap: 12,
//   },
//   avatar: {width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: '#06CFF9'},
//   avatarPlaceholder: {
//     width: 56, height: 56, borderRadius: 28,
//     backgroundColor: '#e0f9ff', justifyContent: 'center', alignItems: 'center',
//   },
//   uploadText: {color: '#06CFF9', fontWeight: '600', fontSize: 14},
//   subText: {color: '#6b7280', fontSize: 12, marginTop: 2},
// });

// const loaderStyles = StyleSheet.create({
//   overlay: {
//     position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center', alignItems: 'center', zIndex: 9999,
//   },
// });

// export default SelectedSectionsScreen;

import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Image,
  PermissionsAndroid,
  Alert,
  ActivityIndicator,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useNavigation, useRoute} from '@react-navigation/native';
import ImagePicker from 'react-native-image-crop-picker';

import styles from '../style/style';
import {sectionInputConfig} from '../data/sectionInputConfig';
import SectionForm from '../components/SectionForm';
import GeneratingLoader from '../components/GeneratingLoader';
import Error from '../components/Error';
import InterstitialManager from '../ads/InterstitialManager';

// ── Import your template generators here ─────────────────────────────────────
// Add more imports as you create Ats2, Modern1, etc.
import {generateAts1PDF} from '../cv/ats/Ats1.js';

// Map templateKey → generator function
// e.g. templateKey = 'ats1', type = 'ats'  →  generateAts1PDF
const templateGenerators = {
  'ats/ats1': generateAts1PDF,
  // 'ats/ats2': generateAts2PDF,
  // 'modern/modern1': generateModern1PDF,
};

// ─────────────────────────────────────────────────────────────────────────────

const multiEntrySections = [
  'Education',
  'Skills',
  'Work Experience',
  'Projects',
  'Certifications',
  'Languages',
  'References',
];

const requiredFields = {
  'Personal Information': ['firstName', 'title', 'email', 'phone', 'address'],
  'Professional Summary': ['summary'],
  'Career Objective': ['objective'],
  Education: ['degree', 'field', 'institution', 'grade', 'startYear', 'endYear'],
  Skills: ['skill'],
  'Work Experience': ['jobTitle', 'company', 'startDate', 'endDate', 'description'],
  Projects: ['projectName', 'tech', 'description'],
  Certifications: ['certificate', 'year'],
  Languages: ['language', 'level'],
  References: ['name', 'contact'],
};

// ─── Request ALL permissions image-crop-picker needs ─────────────────────────
const requestAndroidPermission = async () => {
  if (Platform.OS !== 'android') return true;
  try {
    const androidVersion = parseInt(Platform.Version, 10);
    const permissionsToRequest = [];
    if (androidVersion >= 33) {
      permissionsToRequest.push(PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES);
    } else {
      permissionsToRequest.push(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE);
    }
    permissionsToRequest.push(PermissionsAndroid.PERMISSIONS.CAMERA);
    const results = await PermissionsAndroid.requestMultiple(permissionsToRequest);
    return Object.values(results).every(
      v => v === PermissionsAndroid.RESULTS.GRANTED,
    );
  } catch (err) {
    console.warn('Permission error:', err);
    return false;
  }
};

// ─────────────────────────────────────────────────────────────────────────────

const SelectedSectionsScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {selectedSections = [], templateKey, type} = route.params;

  const isAts = type === 'ats';

  const initialFormData = {};
  const initialErrors = {};
  selectedSections.forEach(section => {
    initialFormData[section.title] = [{}];
    initialErrors[section.title] = [{}];
  });

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState(initialErrors);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const [photoFile, setPhotoFile] = useState(null); // { uri, type, name }

  // ── Form helpers ─────────────────────────────────────────────────────────────
  const updateField = (section, index, key, value) => {
    setFormData(prev => {
      const data = [...(prev[section] || [])];
      data[index] = {...data[index], [key]: value};
      return {...prev, [section]: data};
    });
    setErrors(prev => {
      const sectionErrors = [...(prev[section] || [])];
      if (!sectionErrors[index]) sectionErrors[index] = {};
      sectionErrors[index][key] = '';
      return {...prev, [section]: sectionErrors};
    });
  };

  const addCard = section => {
    setFormData(prev => ({...prev, [section]: [...(prev[section] || []), {}]}));
    setErrors(prev => ({...prev, [section]: [...(prev[section] || []), {}]}));
  };

  const deleteCard = (section, index) => {
    setFormData(prev => {
      const data = [...(prev[section] || [])];
      data.splice(index, 1);
      return {...prev, [section]: data.length ? data : [{}]};
    });
    setErrors(prev => {
      const data = [...(prev[section] || [])];
      data.splice(index, 1);
      return {...prev, [section]: data.length ? data : [{}]};
    });
  };

  // ── Photo picker ──────────────────────────────────────────────────────────────
  const handlePickPhoto = async (sectionTitle, index) => {
    const granted = await requestAndroidPermission();
    if (!granted) {
      Alert.alert(
        'Permission Required',
        'Please go to Settings → Apps → FreeCVMaker → Permissions and enable Camera and Storage.',
      );
      return;
    }
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 300,
        cropping: true,
        cropperCircleOverlay: true,
        includeBase64: false,
        mediaType: 'photo',
        compressImageQuality: 0.8,
      });
      const photo = {
        uri: image.path,
        type: image.mime,
        name: `photo_${Date.now()}.jpg`,
      };
      setPhotoFile(photo);
      updateField(sectionTitle, index, 'photo', image.path);
    } catch (err) {
      if (err?.code === 'E_PICKER_CANCELLED') return;
      Alert.alert(
        'Error: ' + (err?.code || 'UNKNOWN'),
        err?.message || 'Could not open photo picker.',
      );
    }
  };

  // ── Validation ────────────────────────────────────────────────────────────────
  const validateForm = () => {
    let valid = true;
    const newErrors = {};
    selectedSections.forEach(section => {
      const entries = formData[section.title] || [{}];
      newErrors[section.title] = [];
      entries.forEach(entry => {
        const entryErrors = {};
        const required = requiredFields[section.title] || [];
        required.forEach(field => {
          if (!entry[field] || entry[field].trim() === '') {
            entryErrors[field] = `${field} is required`;
            valid = false;
          }
        });
        newErrors[section.title].push(entryErrors);
      });
    });
    setErrors(newErrors);
    return valid;
  };

  // ── Generate CV — fully local, no backend ─────────────────────────────────────
  const handleFinish = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setProgress(0);
    setError(null);

    InterstitialManager.showAd(async () => {
      // Fake progress ticker for UX
      const progressInterval = setInterval(() => {
        setProgress(prev => (prev >= 90 ? 90 : prev + 10));
      }, 300);

      try {
        // Resolve which generator to use based on type + templateKey
        const generatorKey = `${type}/${templateKey}`;
        const generatePDF = templateGenerators[generatorKey];

        if (!generatePDF) {
          throw new Error(`No template found for "${generatorKey}". Please add it to templateGenerators.`);
        }

        // Pass formData — photo uri inside Personal Information is read by the
        // template's imageUriToBase64 helper automatically
        const pdfUri = await generatePDF(formData);

        clearInterval(progressInterval);
        setProgress(100);

        setTimeout(() => {
          navigation.replace('previewScreen', {pdfUri});
        }, 500);

      } catch (err) {
        clearInterval(progressInterval);
        setError(err.message);  // always the real native/JS error
      } finally {
        setTimeout(() => {
          setLoading(false);
          setProgress(0);
        }, 500);
      }
    });
  };

  // ── Error screen ──────────────────────────────────────────────────────────────
  if (error) {
    return (
      <View style={{flex: 1}}>
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={24} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Fill Sections</Text>
        </View>
        <Error message={error} onRetry={handleFinish} />
      </View>
    );
  }

  // ── Main render ───────────────────────────────────────────────────────────────
  return (
    <View style={{flex: 1}}>
      <KeyboardAvoidingView
        style={{flex: 1, backgroundColor: '#f3f4f6'}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={24} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Fill Sections</Text>
        </View>

        <ScrollView
          contentContainerStyle={{paddingBottom: 150}}
          keyboardShouldPersistTaps="handled">

          {selectedSections.map(section => {
            const config = sectionInputConfig[section.title];
            if (!config) return null;

            const entries = formData[section.title] || [{}];
            const sectionErrors = errors[section.title] || [];
            const isMulti = multiEntrySections.includes(section.title);

            const visibleFields = config.fields.filter(
              f => !(f.isPhotoField && isAts),
            );
            const hasPhotoField =
              !isAts && config.fields.some(f => f.isPhotoField);

            return (
              <View key={section.title} style={{padding: 15}}>
                <Text style={{fontSize: 18, fontWeight: '700', marginBottom: 10}}>
                  {section.title}
                </Text>

                {entries.map((entry, index) => (
                  <View
                    key={index}
                    style={{
                      backgroundColor: '#fff',
                      borderRadius: 12,
                      padding: 15,
                      marginBottom: 15,
                      shadowColor: '#000',
                      shadowOffset: {width: 0, height: 2},
                      shadowOpacity: 0.1,
                      shadowRadius: 4,
                      elevation: 3,
                      borderWidth: 1,
                      borderColor: '#e5e7eb',
                    }}>

                    {isMulti && visibleFields[0] && entry[visibleFields[0].key] ? (
                      <Text style={{fontWeight: '700', fontSize: 16, marginBottom: 8}}>
                        {entry[visibleFields[0].key]}
                      </Text>
                    ) : null}

                    <SectionForm
                      fields={visibleFields.filter(f => !f.isPhotoField)}
                      data={entry}
                      errors={sectionErrors[index]}
                      onChange={(key, value) =>
                        updateField(section.title, index, key, value)
                      }
                    />

                    {/* Photo Picker — hidden for ATS templates */}
                    {hasPhotoField && (
                      <View style={{marginTop: 12}}>
                        <Text style={photoStyles.label}>
                          Profile Photo (optional)
                        </Text>
                        <TouchableOpacity
                          onPress={() => handlePickPhoto(section.title, index)}
                          style={photoStyles.pickerBox}
                          activeOpacity={0.8}>
                          {entry.photo ? (
                            <Image
                              source={{uri: entry.photo}}
                              style={photoStyles.avatar}
                            />
                          ) : (
                            <View style={photoStyles.avatarPlaceholder}>
                              <MaterialIcons name="add-a-photo" size={24} color="#06CFF9" />
                            </View>
                          )}
                          <View style={{flex: 1}}>
                            <Text style={photoStyles.uploadText}>
                              {entry.photo ? 'Change Photo' : 'Upload Photo'}
                            </Text>
                            <Text style={photoStyles.subText}>
                              {entry.photo
                                ? 'Tap to pick a different photo'
                                : 'Tap to pick & crop from gallery'}
                            </Text>
                          </View>
                          {entry.photo && (
                            <TouchableOpacity
                              onPress={() => {
                                updateField(section.title, index, 'photo', null);
                                setPhotoFile(null);
                              }}
                              hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}>
                              <MaterialIcons name="close" size={20} color="#ef4444" />
                            </TouchableOpacity>
                          )}
                        </TouchableOpacity>
                      </View>
                    )}

                    {isMulti && (
                      <View style={{flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10}}>
                        <TouchableOpacity
                          onPress={() => deleteCard(section.title, index)}
                          style={{marginRight: 10}}>
                          <MaterialIcons name="delete" size={24} color="#ef4444" />
                        </TouchableOpacity>
                        {index === entries.length - 1 && (
                          <TouchableOpacity onPress={() => addCard(section.title)}>
                            <MaterialIcons name="add-circle" size={28} color="#06CFF9" />
                          </TouchableOpacity>
                        )}
                      </View>
                    )}
                  </View>
                ))}
              </View>
            );
          })}
        </ScrollView>

        <View style={[styles.footer, {position: 'absolute', bottom: 0, left: 0, right: 0}]}>
          <TouchableOpacity
            style={styles.footerButton}
            onPress={handleFinish}
            disabled={loading}>
            <Text style={styles.footerButtonText}>Generate CV</Text>
            {loading && <ActivityIndicator size="small" color="white" />}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {loading && (
        <View style={loaderStyles.overlay}>
          <GeneratingLoader progress={progress} />
        </View>
      )}
    </View>
  );
};

const photoStyles = StyleSheet.create({
  label: {fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8},
  pickerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#06CFF9',
    borderStyle: 'dashed',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#f0fdff',
    gap: 12,
  },
  avatar: {width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: '#06CFF9'},
  avatarPlaceholder: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: '#e0f9ff', justifyContent: 'center', alignItems: 'center',
  },
  uploadText: {color: '#06CFF9', fontWeight: '600', fontSize: 14},
  subText: {color: '#6b7280', fontSize: 12, marginTop: 2},
});

const loaderStyles = StyleSheet.create({
  overlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center', alignItems: 'center', zIndex: 9999,
  },
});

export default SelectedSectionsScreen;