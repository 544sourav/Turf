
import { Slot } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import "../global.css";
import { store } from "../src/redux/store";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { View } from "react-native";

export default function RootLayout() {
  return (
    <SafeAreaProvider className="bg-black">
      <Provider store={store}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          {/* <View className="absolute top-0 left-0 right-0 z-50 h-12 bg-black" /> */}
          <Slot />
        </GestureHandlerRootView>
      </Provider>
    </SafeAreaProvider>
  );
}
