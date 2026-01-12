import { Text, View } from "react-native";
import { Video } from "expo-av";
import { useRef, useState } from "react";
import AppButton from "../components/AppButton";

const STREAMS = [
    {
        title: "Test Stream",
        url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
    },
];

export default function VideoPlayerScreen() {
    const videoRef = useRef(null);
    const [status, setStatus] = useState({});

    return (
        <View style={{ flex: 1, padding: 10 }}>
            <View style={{ flex: 1, }}>
                <Text variant="title">Video Player</Text>

                <Video
                    ref={videoRef}
                    style={{ width: "100%", height: 220 }}
                    source={{ uri: STREAMS[0].url }}
                    useNativeControls
                    resizeMode="contain"
                    onPlaybackStatusUpdate={setStatus}
                />

                <AppButton
                    title={status.isPlaying ? "Pause" : "Play"}
                    onPress={() =>
                        status.isPlaying
                            ? videoRef.current.pauseAsync()
                            : videoRef.current.playAsync()
                    }
                />
            </View>
        </View>
    );
}
