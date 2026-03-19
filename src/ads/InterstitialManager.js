import { InterstitialAd, AdEventType, TestIds } from 'react-native-google-mobile-ads';

const adUnitId = __DEV__
  ? TestIds.INTERSTITIAL
  : 'ca-app-pub-8201546963715274/8089932567';

class InterstitialManager {
  constructor() {
    this.loaded = false;
    this.loading = false;
    this.callback = null;

    this.interstitial = InterstitialAd.createForAdRequest(adUnitId, {
      requestNonPersonalizedAdsOnly: true,
    });

    this.setupListeners();
    this.loadAd();
  }

  setupListeners() {
    this.interstitial.addAdEventListener(AdEventType.LOADED, () => {
      this.loaded = true;
      this.loading = false;
      console.log('✅ Interstitial loaded');
    });

    this.interstitial.addAdEventListener(AdEventType.CLOSED, () => {
      console.log('🔁 Interstitial closed');
      this.loaded = false;

      if (this.callback) {
        const cb = this.callback;
        this.callback = null;
        cb(); // ✅ run after ad fully closes
      }

      this.loadAd(); // preload next
    });

    this.interstitial.addAdEventListener(AdEventType.ERROR, () => {
      this.loaded = false;
      this.loading = false;

      if (this.callback) {
        const cb = this.callback;
        this.callback = null;
        cb(); // run anyway if error
      }

      setTimeout(() => this.loadAd(), 3000);
    });
  }

  loadAd() {
    if (this.loading || this.loaded) return;

    this.loading = true;
    this.interstitial.load();
  }

  showAd(callback) {
    if (this.loaded) {
      this.callback = callback;
      this.interstitial.show();
    } else {
      // If not ready → just continue immediately
      if (callback) callback();
    }
  }
}

export default new InterstitialManager();