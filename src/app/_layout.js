import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
        <Drawer.Screen name="index" options={{ title: 'Início' }} />
        <Drawer.Screen name="ifpr" options={{ title: 'IFPR' }} />
        <Drawer.Screen name="reactnative" options={{ title: 'React Native' }} />
        <Drawer.Screen name="wikipedia" options={{ title: 'Wikipédia' }} />
      </Drawer>
    </GestureHandlerRootView>
  );
}
