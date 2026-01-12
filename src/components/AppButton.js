import { Pressable, Text, TouchableOpacity } from "react-native";

export default function AppButton({ title, onPress }) {
    return (
        <TouchableOpacity
            activeOpacity={0.6}
            onPress={onPress}
            style={{
                padding: 14,
                marginVertical: 6,
                borderRadius: 8,
                backgroundColor: "#4f46e5",
                alignItems: "center",
            }}
        >
            <Text style={{ color: "white",fontSize:16, fontWeight: "600" }}>
                {title}
            </Text>
        </TouchableOpacity>
    );
}
