import React, { useEffect,useState, useRef } from 'react'
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import styles from '../style/style'
import BannerAdComponent from '../components/BannerAdComponent'

const { width } = Dimensions.get('window')

const sliderData = [
  {
    title: 'Create a Professional CV',
    subtitle: 'Build a job-ready resume in just a few minutes',
    icon: 'description',
  },
  {
    title: 'Modern CV Templates',
    subtitle: 'Designed for recruiters and ATS systems',
    icon: 'layers',
  },
  {
    title: 'Download & Share',
    subtitle: 'Export high-quality PDF instantly',
    icon: 'file-download',
  },
]

const Home = ({ navigation }) => {
  const scrollX = useRef(new Animated.Value(0)).current
  const scrollRef = useRef(null)
  const indexRef = useRef(0)
  
  /** AUTO SLIDE */
  useEffect(() => {
    const interval = setInterval(() => {
      indexRef.current =
        indexRef.current === sliderData.length - 1
          ? 0
          : indexRef.current + 1

      scrollRef.current?.scrollTo({
        x: indexRef.current * width,
        animated: true,
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      {/* HEADER */}
      <View style={styles.headerContainer}>
        <View style={styles.headerLeft}>
          <Image
            style={styles.logoImage}
            source={require('../assets/images/logo.png')}
            resizeMode='contain'
          />
          <Text style={styles.appTitle}>
            <Text style={styles.brandText}>Free</Text>
            <Text style={styles.normalText}> CV Maker</Text>
          </Text>
        </View>

        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <MaterialIcons name="menu" size={28} color="#111827" />
        </TouchableOpacity>
      </View>

    <BannerAdComponent/>
      {/* SLIDER */}
      <View style={{ paddingTop: 20 }}>
        <Animated.ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false }
          )}
          onMomentumScrollEnd={(e) => {
            indexRef.current = Math.round(
              e.nativeEvent.contentOffset.x / width
            )
          }}
        >
          {sliderData.map((item, index) => (
            <View key={index} style={{ width, paddingHorizontal: 20,paddingVertical:20 }}>
              <View
                style={{
                  backgroundColor: '#E6F9FD',
                  borderRadius: 26,
                  padding: 28,
                  height: 210,
                  justifyContent: 'center',
                  elevation: 4,
                }}
              >
                <View style={styles.iconCircle}>
                  <MaterialIcons
                    name={item.icon}
                    size={28}
                    color="#01D3F8"
                  />
                </View>

                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: '800',
                    color: '#111827',
                    marginTop: 16,
                  }}
                >
                  {item.title}
                </Text>

                <Text
                  style={{
                    fontSize: 15,
                    color: '#374151',
                    marginTop: 6,
                    lineHeight: 22,
                  }}
                >
                  {item.subtitle}
                </Text>
              </View>
            </View>
          ))}
        </Animated.ScrollView>

        {/* DOTS (ANIMATED & PERFECT SYNC) */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            marginTop: 18,
          }}
        >
          {sliderData.map((_, index) => {
            const inputRange = [
              (index - 1) * width,
              index * width,
              (index + 1) * width,
            ]

            const scale = scrollX.interpolate({
              inputRange,
              outputRange: [1, 1.8, 1],
              extrapolate: 'clamp',
            })

            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.4, 1, 0.4],
              extrapolate: 'clamp',
            })

            return (
              <Animated.View
                key={index}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: '#01D3F8',
                  marginHorizontal: 6,
                  transform: [{ scale }],
                  opacity,
                }}
              />
            )
          })}
        </View>
      </View>

      {/* CTA */}
      <View style={{ marginTop: 40, alignItems: 'center' }}>
        <TouchableOpacity
          style={[styles.primaryButton, { width: '85%' }]}
          onPress={() => navigation.navigate('templatescreen')}
        >
          <Text style={styles.primaryButtonText}>
            Create New CV
          </Text>
        </TouchableOpacity>

        <Text
          style={{
            marginTop: 16,
            fontSize: 14,
            color: '#6B7280',
            textAlign: 'center',
            paddingHorizontal: 40,
          }}
        >
          Trusted by thousands of job seekers to create clean,
          modern, and professional resumes.
        </Text>
      </View>
    <BannerAdComponent/>
    </View>
  )
}

export default Home
