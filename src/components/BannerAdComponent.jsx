import React, { useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import {
  BannerAd,
  BannerAdSize,
  TestIds,
} from 'react-native-google-mobile-ads';

const adUnitId = __DEV__
  ? TestIds.BANNER
  : 'ca-app-pub-xxxxxxxxxxxxx/yyyyyyyyyyyyy';

const BannerAdComponent = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <View style={styles.container}>
      <BannerAd
        unitId={adUnitId}
        size={BannerAdSize.BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: true,
        }}
        onAdLoaded={() => {
          setLoaded(true);
          console.log('Ad Loaded Successfully');
        }}
        onAdFailedToLoad={(error) => {
          console.log('Ad Failed to Load: ', error);
        }}
      />
    </View>
  );
};

export default BannerAdComponent;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
});