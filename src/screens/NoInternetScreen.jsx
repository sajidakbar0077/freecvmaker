import React, { useEffect, useRef } from 'react'
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native'

const PRIMARY = '#01D3F8'

const NoInternetScreen = () => {
  const pulse = useRef(new Animated.Value(1)).current
  const fade = useRef(new Animated.Value(0)).current
  const slideY = useRef(new Animated.Value(40)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideY, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start()

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.15,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start()
  }, [])

  return (
    <View style={styles.container}>
      {/* Background decorative circles */}
      <View style={[styles.bgCircle, styles.bgCircle1]} />
      <View style={[styles.bgCircle, styles.bgCircle2]} />

      <Animated.View
        style={[
          styles.content,
          { opacity: fade, transform: [{ translateY: slideY }] },
        ]}
      >
        {/* Pulsing icon */}
        <Animated.View
          style={[styles.iconRing, { transform: [{ scale: pulse }] }]}
        >
          <View style={styles.iconInner}>
            <View style={styles.wifiBar3} />
            <View style={styles.wifiBar2} />
            <View style={styles.wifiBar1} />
            <View style={styles.wifiDot} />
            <View style={styles.crossLine} />
          </View>
        </Animated.View>

        <Text style={styles.title}>No Connection</Text>
        <Text style={styles.subtitle}>
          You're offline. Please check your Wi-Fi or mobile data and try again.
        </Text>

        <View style={styles.pill}>
          <View style={styles.pillDot} />
          <Text style={styles.pillText}>Waiting for network…</Text>
        </View>
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020D10',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  bgCircle: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: PRIMARY + '22',
  },
  bgCircle1: {
    width: 340,
    height: 340,
    top: -60,
    right: -80,
    backgroundColor: PRIMARY + '08',
  },
  bgCircle2: {
    width: 260,
    height: 260,
    bottom: -40,
    left: -60,
    backgroundColor: PRIMARY + '06',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  iconRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: PRIMARY + '55',
    backgroundColor: PRIMARY + '12',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 12,
  },
  iconInner: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 8,
    position: 'relative',
  },
  wifiDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: PRIMARY,
    marginBottom: 4,
    opacity: 0.4,
  },
  wifiBar1: {
    width: 14,
    height: 14,
    borderRadius: 14,
    borderWidth: 3,
    borderColor: PRIMARY,
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginBottom: 2,
    opacity: 0.4,
    transform: [{ rotate: '45deg' }],
  },
  wifiBar2: {
    width: 24,
    height: 24,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: PRIMARY,
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginBottom: 2,
    opacity: 0.3,
    transform: [{ rotate: '45deg' }],
  },
  wifiBar3: {
    width: 36,
    height: 36,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: PRIMARY,
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginBottom: 2,
    opacity: 0.2,
    transform: [{ rotate: '45deg' }],
  },
  crossLine: {
    position: 'absolute',
    width: 52,
    height: 2.5,
    backgroundColor: '#FF4D4D',
    borderRadius: 2,
    top: '50%',
    left: 0,
    transform: [{ rotate: '-45deg' }],
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#8899A6',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 36,
    maxWidth: 280,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PRIMARY + '18',
    borderWidth: 1,
    borderColor: PRIMARY + '44',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    gap: 8,
  },
  pillDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PRIMARY,
    opacity: 0.8,
  },
  pillText: {
    color: PRIMARY,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
})

export default NoInternetScreen