import { useState } from "react";
import AuthForm from "../../src/components/auth/authForm";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  KeyboardAvoidingView,
  ScrollView,
  Text,
  View,
  Platform,
  Pressable,
  Alert,
} from "react-native";
import { Link, router } from "expo-router";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setLoading,setSignupData } from "@/src/slices/authSlice";
import { sendOTP } from "@/src/services/operations/auth";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {loading} = useSelector((state:any) => state.auth);
  const dispatch = useDispatch();
  
  const onSubmit = async () => {
    try {
      dispatch(setLoading(true));

      const res = await sendOTP(email);
      
      dispatch(setSignupData({ email, password }));
      router.push("/verifyOTP");
    } catch (error: any) {
      Alert.alert(
        "Error",
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      dispatch(setLoading(false));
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
    // {
    //   label: "Confirm Password",
    //   placeholder: "Re-enter your password",
    //   value: password,
    //   onChangeText: setPassword,
    //   secureTextEntry: true,
    // },
  ];
  const authData = {
    headerimage: "https://cdn-icons-png.flaticon.com/512/5087/5087579.png",
    title: "Create Your Account",
    subtitle: "Sign in to continue",
    buttonText: "Sign In",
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
          {/* <ScrollView
            contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
            keyboardShouldPersistTaps="handled"
          > */}
          <AuthForm {...authData} />

          {/* Footer */}
          <View className="flex-row justify-center mt-6 mb-4">
            <Text className="text-gray-500">Already signed up? </Text>
          
              <Pressable onPress={() => router.replace("/login")}>
                <Text className="text-black font-semibold">Log in</Text>
              </Pressable>
          
          </View>
          {/* </ScrollView> */}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
