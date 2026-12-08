import { THEME } from "@/constants/theme";
import { apiFetch } from "@/services/api";
import { isLoggedIn } from "@/services/token";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
    const router = useRouter();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    function checkApiReachability() {
        try {
            setLoading(true);
            setError(null);

            const data = apiFetch("/");
        }
        catch (error) {
            setError('Não foi possível conectar-se ao servidor.');
        } finally {
            setLoading(false);
        }
    }

    async function checkAuth() {
        const logged = await isLoggedIn();

        if (logged) {
            router.replace("/(tabs)/home");
        } else {
            router.replace("/(auth)/login");
        }
    }

    if (loading) {
        return (
            <SafeAreaView style={[{ flex: 1, backgroundColor: THEME.colors.background, }, { justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={[{ color: THEME.colors.textMuted, margin: 16 }]}>Bem-vindo ao Polikt. Por favor, aguarde enquanto nosso sistema se conecta à API...</Text>
                <ActivityIndicator size="large" color={THEME.colors.primary} />
            </SafeAreaView>
        );
    }


    useEffect(() => {
        checkApiReachability();
        checkAuth();
    }, []);

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: THEME.colors.background }}>
            <ActivityIndicator color={THEME.colors.primary} />
        </View>
    );
}