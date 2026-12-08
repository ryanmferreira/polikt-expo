import { Link, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getErrorMessage } from '../../services/api';
import { loginUser, registerUser } from '../../services/users';
import { showAlert } from '../../utils/alert';

import { THEME } from '../../constants/theme';
import { authStyles } from '../../styles/authStyles';
import { responsiveStyles } from '../../styles/responsiveStyles';

export default function RegisterScreen() {
    const router = useRouter();

    const [loading, setLoading] = useState(false);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [nameError, setNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');

    useEffect(() => {
        setNameError(name.trim() ? "" : "Digite seu nome.");

        const validMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        setEmailError(email === "" || validMail ? "" : "Digite um e-mail válido.");

        setPasswordError(password === "" || password.length >= 6 ? "" : "A senha deve ter pelo menos 6 caracteres.");

        setConfirmPasswordError(confirmPassword === "" || password === confirmPassword ? "" : "As senhas não coincidem.");
    }, [name, email, password, confirmPassword]);

    const handleRegister = async () => {
        const validName = name.trim() !== "";
        const validMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        const validPassword = password.length >= 6;
        const passwordsMatch = password === confirmPassword;

        setNameError(validName ? "" : "Digite seu nome.");
        setEmailError(validMail ? "" : "Digite um e-mail válido.");
        setPasswordError(validPassword ? "" : "A senha deve ter pelo menos 6 caracteres.");
        setConfirmPasswordError(passwordsMatch ? "" : "As senhas não coincidem.");

        if (!validName || !validMail || !validPassword || !passwordsMatch) {
            return;
        }

        try {
            setLoading(true);

            await registerUser(name.trim(), email.trim(), password, phone.trim());
            await loginUser(email.trim(), password);

            router.replace("/(tabs)/home");
        } catch (error) {
            showAlert("Erro ao criar conta", getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <SafeAreaView style={[authStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={[authStyles.buttonText, { margin: 16 }]}>Cadastrando usuário. Você será redirecionado.</Text>
                <ActivityIndicator size="large" color={THEME.colors.primary} />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={authStyles.container}>
            <ScrollView
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[authStyles.scrollContent, responsiveStyles.formContent]} >

                {/* Header */}
                <View style={authStyles.headerGroup}>
                    <Text style={authStyles.headerTitle}>BEM-VINDO</Text>
                    <Text style={authStyles.headerSubtitle}>O que gostaria de aprender hoje?</Text>
                </View>

                <View style={authStyles.divider} />

                {/* Card Form */}
                <View style={authStyles.card}>
                    <Text style={authStyles.cardTitle}>CRIAR CONTA</Text>

                    {/* Name */}
                    <View style={authStyles.fieldGroup}>
                        <Text style={authStyles.label}>Nome:</Text>
                        <TextInput
                            style={authStyles.input}
                            placeholder="Nome Sobrenome"
                            placeholderTextColor={THEME.colors.textMuted}
                            value={name}
                            onChangeText={setName} />

                        {nameError !== '' && <Text style={authStyles.errorText}>{nameError}</Text>}
                    </View>

                    {/* Email */}
                    <View style={authStyles.fieldGroup}>
                        <Text style={authStyles.label}>E-mail:</Text>
                        <TextInput
                            style={authStyles.input}
                            placeholder="nome@dominio.com"
                            placeholderTextColor={THEME.colors.textMuted}
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none" />

                        {emailError !== '' && <Text style={authStyles.errorText}>{emailError}</Text>}
                    </View>

                    {/* Phone */}
                    <View style={authStyles.fieldGroup}>
                        <Text style={authStyles.label}>Telefone:</Text>
                        <TextInput
                            style={authStyles.input}
                            placeholder="(11) 9XXXX-XXXX"
                            placeholderTextColor={THEME.colors.textMuted}
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                        />
                    </View>

                    {/* Password */}
                    <View style={authStyles.fieldGroup}>
                        <Text style={authStyles.label}>Senha:</Text>
                        <TextInput
                            style={authStyles.input}
                            placeholder="********"
                            placeholderTextColor={THEME.colors.textMuted}
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry />

                        {passwordError !== '' && <Text style={authStyles.errorText}>{passwordError}</Text>}
                    </View>

                    {/* Confirm password */}
                    <View style={authStyles.fieldGroup}>
                        <Text style={authStyles.label}>Repita a senha:</Text>
                        <TextInput
                            style={authStyles.input}
                            placeholder="********"
                            placeholderTextColor={THEME.colors.textMuted}
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            secureTextEntry />

                        {confirmPasswordError !== '' && <Text style={authStyles.errorText}>{confirmPasswordError}</Text>}
                    </View>

                    {/* Register button */}
                    <TouchableOpacity style={authStyles.button} activeOpacity={0.8} onPress={handleRegister}>
                        <Text style={authStyles.buttonText}>Criar</Text>
                    </TouchableOpacity>

                    <View style={authStyles.cardDivider} />

                    {/* Go to login */}
                    <Link href="/(auth)/login" asChild>
                        <TouchableOpacity>
                            <Text style={authStyles.linkText}>Já possui conta? Entre aqui!</Text>
                        </TouchableOpacity>
                    </Link>

                    {/* Forgot password */}
                    <TouchableOpacity>
                        <Text style={authStyles.linkText}>Esqueci a senha</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}