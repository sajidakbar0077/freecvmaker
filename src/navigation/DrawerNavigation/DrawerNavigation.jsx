import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import StackNavigation from '../stackNavigation/StackNavigation'
import CustomDrawerContent from './CustomDrawerContent'

const Drawer = createDrawerNavigator()

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      screenOptions={{ headerShown: false }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="HomeDrawer" component={StackNavigation} />
    </Drawer.Navigator>
  )
}

export default DrawerNavigation
