import { AppOpenAd, AdEventType, TestIds } from 'react-native-google-mobile-ads';
import { AppState } from 'react-native';

class AppOpenAdManager {
  constructor() {
    this.adLoaded = false;
    this.isShowing = false;
    this.adUnitId = __DEV__ ? TestIds.APP_OPEN : 'ca-app-pub-xxxx/yyyy';
    this.appState = AppState.currentState;

    AppState.addEventListener('change', this.handleAppStateChange);
  }

  loadAd = () => {
    if (this.adLoaded) return;

    console.log('Loading App Open Ad...');

    AppOpenAd.load(
      this.adUnitId,
      {
        requestNonPersonalizedAdsOnly: true,
      },
      (type, error) => {
        if (type === AdEventType.LOADED) {
          console.log('App Open Ad Loaded ✅');
          this.adLoaded = true;

          if (this.appState === 'active') this.showAd();
        } else if (type === AdEventType.ERROR) {
          console.log('App Open Ad Failed ❌', error);
          this.adLoaded = false;
        } else if (type === AdEventType.CLOSED) {
          console.log('App Open Ad Closed ⬇️');
          this.adLoaded = false;
          this.loadAd(); // preload next ad
        }
      },
    );
  };

  showAd = () => {
    if (!this.adLoaded) {
      console.log('App Open Ad not loaded yet');
      return;
    }
    if (this.isShowing) return;

    console.log('Showing App Open Ad...');
    this.isShowing = true;

    AppOpenAd.show(this.adUnitId)
      .then(() => {
        this.isShowing = false;
        this.adLoaded = false;
      })
      .catch(err => {
        console.log('Failed to show App Open Ad ❌', err);
        this.isShowing = false;
        this.adLoaded = false;
      });
  };

  handleAppStateChange = nextState => {
    if (this.appState.match(/inactive|background/) && nextState === 'active') {
      console.log('App came to foreground');
      this.showAd();
    }
    this.appState = nextState;
  };
}

export default new AppOpenAdManager();