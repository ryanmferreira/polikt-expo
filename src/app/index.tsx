import { THEME } from "@/constants/theme";
import { apiFetch } from "@/services/api";
import { isLoggedIn } from "@/services/token";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
    const router = useRouter();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    async function initializeApp() {
        try {
            setLoading(true);
            setError(null);

            await apiFetch("/");
        } catch {
            setLoading(false);
            setError("Não foi possível conectar-se ao servidor.");
        } finally {
            setLoading(false);
        }

        const logged = await isLoggedIn();
        router.replace(logged ? "/(tabs)/home" : "/(auth)/login");
    }

    useEffect(() => {
        initializeApp();
    }, []);

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <Text style={styles.text}>Bem-vindo ao Polikt. Por favor, aguarde enquanto nosso sistema se conecta à API...</Text>
                <ActivityIndicator size="large" color={THEME.colors.primary} />
            </SafeAreaView>
        );
    }

    if (error) {
        return (
            <SafeAreaView style={styles.container}>
                <Text style={styles.text}>{error}</Text>
                <Pressable onPress={initializeApp}>
                    <Text style={styles.reloadButton}>Tentar novamente</Text>
                </Pressable>
            </SafeAreaView>
        );
    }

    return null;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: THEME.colors.background
    },
    text: {
        color: THEME.colors.textMuted,
        margin: 16
    },
    reloadButton: {
        color: THEME.colors.primary
    },
});