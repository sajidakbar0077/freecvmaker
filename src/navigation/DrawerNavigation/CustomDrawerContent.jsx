import React from 'react'
import { View, Text, Image, TouchableOpacity, Linking, Share, ScrollView } from 'react-native'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import styles from '../../style/style'

const CustomDrawerContent = ({ navigation }) => {


  const shareApp = async () => {
    await Share.share({
      message:
        'Check out this awesome CV Builder app:\nhttps://play.google.com/store/apps/details?id=com.sifreecvmaker',
    })
  }

  const DrawerItem = ({ icon, label, onPress }) => (
    <TouchableOpacity onPress={onPress} style={[styles.card, { marginVertical:12,marginHorizontal:0,paddingVertical:10,}]}>
      <View style={styles.iconCircle}>
        <MaterialIcons name={icon} size={24} color="#01D3F8" />
      </View>
      <View style={{ marginLeft: 12 }}>
        <Text style={styles.title}>{label}</Text>
      </View>
    </TouchableOpacity>
  )

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff'}}>
      {/* Drawer Header */}
      <View style={{ alignItems: 'center', marginBottom: 24,backgroundColor:"#01D3F8",paddingVertical:40}}>
        <Image
          source={require('../../assets/images/logo2.png')}
          style={ {width: 60, height: 60, borderRadius: 30}}
        />
        <Text style={[styles.headerTitle, { marginTop: 12 }]}>Free CV Maker</Text>
        <Text style={[styles.detailText, { textAlign: 'center', marginTop: 4 }]}>
          Build professional CVs in minutes
        </Text>
      </View>

      {/* Drawer Items */}
      <View style={{ paddingHorizontal: 16 }}>
        <DrawerItem
          icon="home"
          label="Home"
          onPress={() => navigation.navigate('HomeDrawer')}
        />

        <DrawerItem
          icon="star-rate"
          label="Rate Us"
          onPress={() => Linking.openURL(
            'https://play.google.com/store/apps/details?id=com.sifreecvmaker'
          )}
        />

        <DrawerItem
          icon="share"
          label="Share"
          onPress={shareApp}
        />

        <DrawerItem
          icon="apps"
          label="More Apps"
          onPress={() => Linking.openURL(
            'https://play.google.com/store/apps/dev?id=6304386799744041178'
          )}
        />
        <DrawerItem
          icon="shield"
          label="Privacy Policy"
          onPress={() => Linking.openURL(
            'https://freecvmaker.studiosiapps.com/'
          )}
        />
      </View>
    </ScrollView>
  )
}

export default CustomDrawerContent
