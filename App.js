import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as Notifications from "expo-notifications";
import { useEffect } from "react";

import WebViewScreen from "./src/screens/WebViewScreen";
import VideoPlayerScreen from "./src/screens/VideoPlayerScreen";
import { Alert } from "react-native";

const Stack = createNativeStackNavigator();


export default function App() {

  useEffect(() => {
    const configureNotificationsAsync = async () => {
      const { granted } = await Notifications.requestPermissionsAsync();
      if (!granted) {
        Alert.alert("Notification Permissions not granted!");
        return console.warn("Notification Permissions not granted!");
      }

      Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldPlaySound: true,
          shouldShowAlert: true,
          shouldSetBadge: false,
        }),
      });
    };
    configureNotificationsAsync();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="WebView Screen" component={WebViewScreen} />
        <Stack.Screen name="Video Player Screen" component={VideoPlayerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
