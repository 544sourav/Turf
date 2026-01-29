import { useState } from "react";
import AuthForm from "../../src/components/auth/authForm";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  KeyboardAvoidingView,
  Text,
  View,
  Platform,
  Pressable,
  Alert,
} from "react-native";
import { Link, router } from "expo-router";
import { useDispatch } from "react-redux";

import { login } from "@/src/services/operations/auth";
export default function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const onSubmit =async () => {
    console.log(email, password);
    setLoading(true);
    try{
        await login(email, password,dispatch);

        router.replace("/");
    }
    catch(error){
      console.log(error)
      const message = error instanceof Error ? error.message : "An unknown error occurred"; 
      Alert.alert("Login Failed", message);
    }
    finally{
      setLoading(false);
    }
  };

  const fields = [
    {
      label: "Email",
      placeholder: "Enter your email",
      value: email,
      onChangeText: setEmail,
      keyboardType: "email-address",
    },
    {
      label: "Password",
      placeholder: "Enter your password",
      value: password,
      onChangeText: setPassword,
      secureTextEntry: true,
    },
  ];
  const authData = {
    headerimage: "https://cdn-icons-png.flaticon.com/512/5087/5087579.png",
    title: "Welcome Back",
    subtitle: "Login in to continue",
    buttonText: "Log In",
    loading: loading,
    onSubmit: onSubmit,
    fields: fields,
  };
  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        className=" h-full bg-white"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
      >
        <View className="flex-1 justify-end">
          {/* form */}
          <AuthForm {...authData} />

          {/* Footer */}
          <View className="flex-row justify-center mt-6 mb-4">
            <Text className="text-gray-500">Don’t have an account? </Text>
            
              <Pressable onPress={() => router.replace("/signup")}>
                <Text className="text-black font-semibold">Sign Up</Text>
              </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
