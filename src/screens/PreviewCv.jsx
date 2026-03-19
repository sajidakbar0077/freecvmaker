// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   Pressable,
//   TouchableOpacity,
//   Alert,
//   Platform,
//   ToastAndroid,
// } from 'react-native';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import Pdf from 'react-native-pdf';
// import {useNavigation, useRoute} from '@react-navigation/native';
// import RNFS from 'react-native-fs';
// import styles from '../style/style';
// import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
// import BannerAdComponent from '../components/BannerAdComponent';
// const PreviewCv = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const {pdfUri} = route.params;
//   const [downloading, setDownloading] = useState(false);

//   if (!pdfUri) return <Text>PDF not found</Text>;

//   // ─── Request storage permission (Android < 13) ──────────────────────────────
// const requestStoragePermission = async () => {
//   if (Platform.OS !== 'android') return true;

//   try {
//     const androidVersion = parseInt(Platform.Version, 10);

//     let permission;

//     if (androidVersion >= 33) {
//       // Android 13+
//       permission = PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
//     } else {
//       // Android 12 and below
//       permission = PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE;
//     }

//     const status = await check(permission);

//     if (status === RESULTS.GRANTED) {
//       return true;
//     }

//     if (status === RESULTS.DENIED) {
//       const requestStatus = await request(permission);
//       return requestStatus === RESULTS.GRANTED;
//     }

//     if (status === RESULTS.BLOCKED) {
//       Alert.alert(
//         'Permission Required',
//         'Please enable storage permission from settings.',
//       );
//       return false;
//     }

//     return false;

//   } catch (error) {
//     console.log('Permission error:', error);
//     return false;
//   }
// };

//   // ─── Download handler ────────────────────────────────────────────────────────
//   const handleDownload = async () => {
//     if (downloading) return;

//     const granted = await requestStoragePermission();
//     if (!granted) {
//       Alert.alert(
//         'Permission Required',
//         'Please allow storage access to download your CV.',
//       );
//       return;
//     }

//     try {
//       setDownloading(true);

//       // Source path (strip file:// prefix)
//       const sourcePath = pdfUri.replace('file://', '');

//       // ✅ Save to Downloads folder
//       const fileName = `CV_${Date.now()}.pdf`;
//       const destPath = `${RNFS.DownloadDirectoryPath}/${fileName}`;

//       await RNFS.copyFile(sourcePath, destPath);

//       // ✅ Show success toast
//       if (Platform.OS === 'android') {
//         ToastAndroid.show(
//           `✅ CV saved to Downloads/${fileName}`,
//           ToastAndroid.LONG,
//         );
//       } else {
//         Alert.alert('Downloaded!', `CV saved as ${fileName}`);
//       }
//     } catch (error) {
//       console.log('Download error:', error);
//       Alert.alert('Download Failed', error.message || 'Could not save CV.');
//     } finally {
//       setDownloading(false);
//     }
//   };

//   return (
//     <View style={{flex: 1, backgroundColor: '#f3f4f6'}}>

//       {/* ── Header ──────────────────────────────────────────────────────────── */}
//       <View style={styles.headerContainer}>
//         <Pressable onPress={() => navigation.goBack()}>
//           <MaterialIcons name="arrow-back" size={24} color="#111827" />
//         </Pressable>
//         <Text style={styles.headerTitle}>CV Preview</Text>


//       </View>

//       {/* ── PDF Viewer ──────────────────────────────────────────────────────── */}
//       <View style={{flex: 1}}>
//         <Pdf
//           source={{uri: pdfUri, cache: true}}
//           style={{flex: 1}}
//           onError={error => console.log('PDF load error:', error)}
//           onLoadComplete={pages =>
//             console.log(`PDF loaded with ${pages} pages`)
//           }
//         />

//         {/* Scroll hint */}
//         <View
//           style={{
//             position: 'absolute',
//             bottom: 10,
//             left: 0,
//             right: 0,
//             alignItems: 'center',
//           }}>
//           <Text
//             style={{
//               fontSize: 12,
//               color: '#6B7280',
//               backgroundColor: 'rgba(255,255,255,0.9)',
//               paddingHorizontal: 16,
//               paddingVertical: 6,
//               borderRadius: 20,
//             }}>
//             Scroll to review your complete CV
//           </Text>
//         </View>
//       </View>
//             <BannerAdComponent/>
//       {/* ── Footer — single "Download CV" button ────────────────────────────── */}
//       <View style={[styles.footer, {paddingBottom: 30}]}>
//         <TouchableOpacity
//           style={[
//             styles.footerButton,
//             downloading && {backgroundColor: '#9ca3af'},
//           ]}
//           onPress={handleDownload}
//           disabled={downloading}>
//           <MaterialIcons
//             name={downloading ? 'hourglass-empty' : 'file-download'}
//             size={20}
//             color="#fff"
//             style={{marginRight: 8}}
//           />
//           <Text style={styles.footerButtonText}>
//             {downloading ? 'Saving...' : 'Download CV'}
//           </Text>
//         </TouchableOpacity>
//       </View>

//     </View>
//   );
// };

// export default PreviewCv;
import React, {useState} from 'react';
import {
  View,
  Text,
  Pressable,
  TouchableOpacity,
  Alert,
  Platform,
  ToastAndroid,
  StyleSheet,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Pdf from 'react-native-pdf';
import {useNavigation, useRoute} from '@react-navigation/native';
import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';

import styles from '../style/style';
import BannerAdComponent from '../components/BannerAdComponent';

const PreviewCv = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {pdfUri} = route.params;

  const [downloading, setDownloading] = useState(false);
  const [opening, setOpening] = useState(false);

  if (!pdfUri) return <Text>PDF not found</Text>;

  // ── Storage permission (Android < 13) ─────────────────────────────────────
  const requestStoragePermission = async () => {
    if (Platform.OS !== 'android') return true;
    try {
      const androidVersion = parseInt(Platform.Version, 10);
      const permission =
        androidVersion >= 33
          ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
          : PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE;

      const status = await check(permission);
      if (status === RESULTS.GRANTED) return true;
      if (status === RESULTS.DENIED) {
        const result = await request(permission);
        return result === RESULTS.GRANTED;
      }
      if (status === RESULTS.BLOCKED) {
        Alert.alert('Permission Required', 'Please enable storage permission from Settings.');
        return false;
      }
      return false;
    } catch (error) {
      console.log('Permission error:', error);
      return false;
    }
  };

  // ── Download — copies PDF to Downloads folder ─────────────────────────────
  const handleDownload = async () => {
    if (downloading) return;

    const granted = await requestStoragePermission();
    if (!granted) {
      Alert.alert('Permission Required', 'Please allow storage access to download your CV.');
      return;
    }

    try {
      setDownloading(true);
      const sourcePath = pdfUri.replace('file://', '');
      const fileName = `CV_${Date.now()}.pdf`;
      const destPath = `${RNFS.DownloadDirectoryPath}/${fileName}`;
      await RNFS.copyFile(sourcePath, destPath);

      if (Platform.OS === 'android') {
        ToastAndroid.show(`✅ CV saved to Downloads/${fileName}`, ToastAndroid.LONG);
      } else {
        Alert.alert('Downloaded!', `CV saved as ${fileName}`);
      }
    } catch (error) {
      console.log('Download error:', error);
      Alert.alert('Download Failed', error.message || 'Could not save CV.');
    } finally {
      setDownloading(false);
    }
  };

  // ── Open With — launches device PDF viewer via react-native-file-viewer ───
  const handleOpen = async () => {
    if (opening) return;
    try {
      setOpening(true);
      const cleanPath = pdfUri.replace('file://', '');
      await FileViewer.open(cleanPath, {
        showOpenWithDialog: true,
        displayName: 'CV.pdf',
      });
    } catch (error) {
      // User cancelled the picker or no app available
      if (error?.message?.toLowerCase().includes('cancel')) return;
      Alert.alert('Could not open', 'No PDF viewer found on this device.');
    } finally {
      setOpening(false);
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: '#f3f4f6'}}>

      {/* Header */}
      <View style={styles.headerContainer}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#111827" />
        </Pressable>
        <Text style={styles.headerTitle}>CV Preview</Text>

        {/* Open With button — top right */}
        <TouchableOpacity
          onPress={handleOpen}
          disabled={opening}
          style={localStyles.openWithBtn}>
          <MaterialIcons name="open-in-new" size={20} color="#06CFF9" />
          <Text style={localStyles.openWithText}>
            {opening ? 'Opening…' : 'Open with'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* PDF Viewer */}
      <View style={{flex: 1}}>
        <Pdf
          source={{uri: pdfUri, cache: true}}
          style={{flex: 1}}
          onError={error => console.log('PDF load error:', error)}
          onLoadComplete={pages => console.log(`PDF loaded: ${pages} pages`)}
        />

        {/* Scroll hint */}
        <View style={localStyles.scrollHintContainer}>
          <Text style={localStyles.scrollHint}>
            Scroll to review your complete CV
          </Text>
        </View>
      </View>

      <BannerAdComponent />

      {/* Footer — Download button */}
      <View style={[styles.footer, {paddingBottom: 30}]}>
        <TouchableOpacity
          style={[
            styles.footerButton,
            downloading && {backgroundColor: '#9ca3af'},
          ]}
          onPress={handleDownload}
          disabled={downloading}>
          <MaterialIcons
            name={downloading ? 'hourglass-empty' : 'file-download'}
            size={20}
            color="#fff"
            style={{marginRight: 8}}
          />
          <Text style={styles.footerButtonText}>
            {downloading ? 'Saving...' : 'Download CV'}
          </Text>
        </TouchableOpacity>
      </View>

    </View>
  );
};

const localStyles = StyleSheet.create({
  openWithBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginLeft: 'auto',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  openWithText: {
    color: '#06CFF9',
    fontWeight: '600',
    fontSize: 13,
  },
  scrollHintContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  scrollHint: {
    fontSize: 12,
    color: '#6B7280',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
});

export default PreviewCv;