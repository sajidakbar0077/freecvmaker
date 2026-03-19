import React, { useEffect, useRef, useState } from 'react'
import { StatusBar } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native'
import DrawerNavigation from './src/navigation/DrawerNavigation/DrawerNavigation'
import mobileAds, { AppOpenAd, TestIds, AdEventType } from 'react-native-google-mobile-ads'
import SplashScreen from 'react-native-splash-screen'
import NetInfo from '@react-native-community/netinfo'
import NoInternetScreen from './src/screens/NoInternetScreen'

const adUnitId = __DEV__ ? TestIds.APP_OPEN : 'ca-app-pub-xxxxxxxxxxxxx/yyyyyyyyyyyyyy'
const appOpenAd = AppOpenAd.createForAdRequest(adUnitId, {
  requestNonPersonalizedAdsOnly: true,
})

const getConnectionStatus = (state) => {
  if (state.isInternetReachable !== null) {
    return state.isConnected && state.isInternetReachable
  }
  return state.isConnected
}

const App = () => {
  const hasShownOnce = useRef(false)
  const [isConnected, setIsConnected] = useState(null) // null = still checking

  useEffect(() => {
    NetInfo.fetch().then(state => {
      setIsConnected(getConnectionStatus(state))
    })

    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(getConnectionStatus(state))
    })

    return () => unsubscribe()
  }, [])

  useEffect(() => {
    mobileAds()
      .initialize()
      .then(() => {
        console.log('Admob initialized')

        const unsubscribeLoaded = appOpenAd.addAdEventListener(AdEventType.LOADED, () => {
          console.log('App Open Ad loaded')
          if (!hasShownOnce.current) {
            hasShownOnce.current = true
            appOpenAd.show()
          }
        })
        const unsubscribeError = appOpenAd.addAdEventListener(AdEventType.ERROR, error => {
          console.error('App Open Ad error:', error)
        })
        const unsubscribeClosed = appOpenAd.addAdEventListener(AdEventType.CLOSED, () => {
          console.log('App Open Ad closed')
        })

        appOpenAd.load()

        return () => {
          unsubscribeLoaded()
          unsubscribeError()
          unsubscribeClosed()
        }
      })

    SplashScreen.hide()
  }, [])

  // Still determining — render nothing to avoid flicker
  if (isConnected === null) return null

  if (!isConnected) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: '#020D10' }}>
          <StatusBar barStyle="light-content" backgroundColor="#020D10" />
          <NoInternetScreen />
        </SafeAreaView>
      </SafeAreaProvider>
    )
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <NavigationContainer>
          <StatusBar />
          <DrawerNavigation />
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default App