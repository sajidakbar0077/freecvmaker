import Home from '../../screens/Home'
import SelectedSectionsScreen from '../../screens/SelectedSectionsScreen'
import SelectSection from '../../screens/SelectSections'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import TemplateScreen from '../../screens/TemplateScreen'
import SelectCVScreen from '../../screens/SelectCVScreen'
import PreviewCv from '../../screens/PreviewCv'


const StackNavigation = () => {
    const Stack = createNativeStackNavigator()
  return (
   <Stack.Navigator screenOptions={{headerShown:false}}>
          <Stack.Screen name='home' component={Home}/>
          <Stack.Screen name='templatescreen' component={TemplateScreen}/>
          <Stack.Screen name='selectCVScreen' component={SelectCVScreen}/>
          <Stack.Screen name='selectSection' component={SelectSection}/>
          <Stack.Screen name='selectedSections' component={SelectedSectionsScreen}/>
          <Stack.Screen name='previewScreen' component={PreviewCv}/>
        </Stack.Navigator>
  )
}

export default StackNavigation