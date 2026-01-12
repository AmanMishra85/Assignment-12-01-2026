import { View } from "react-native";
import { WebView } from "react-native-webview";
import * as Notifications from "expo-notifications";
import AppButton from "../components/AppButton";
import { scheduleNotification, sendNotification } from "../components/Notification";

export default function WebViewScreen({ navigation }) {

    Notifications.addNotificationResponseReceivedListener((response) => {
        if (response.notification.request.content.data.goToVideo) {
            navigation.navigate("Video Player Screen");
        }
    });

    return (
        <View style={{ flex: 1, padding: 10 }}>
            <View style={{ flex: 1, }}>
                <WebView
                    source={{ uri: "https://houseofedtech.in/" }}
                    onLoadEnd={() =>
                        sendNotification(
                            "WebView Loaded",
                            "Website finished loading"
                        )
                    }
                />
            </View>

            <AppButton
                title="Notify: Welcome"
                onPress={() =>
                    sendNotification("Hello", "Thanks for visiting the WebViewApp")
                }
            />

            <AppButton
                title="Notify & Open Video"
                onPress={() =>
                    scheduleNotification(
                        "Watch Video 🎬",
                        "Tap to open video player",
                        1,
                        true
                    )
                }
            />

            <AppButton
                title="Go to Video Page"
                variant="outline"
                onPress={() => navigation.navigate("Video Player Screen")}
            />
        </View>
    );
}
