import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signup } from "@/src/services/operations/auth";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";


export default function VerifyOTP() {
  const { signupdata } = useSelector((state: any) => state.auth);
  const [otp, setOtp] = useState("");
  const dispatch = useDispatch();
  const onSubmit = async () => {
    console.log("Verifying OTP:", otp);
    try {
      const res = await signup(signupdata.email, signupdata.password, otp , dispatch);
      console.log("Signup successful:", res);
      router.replace("/login");
    } catch (error) {
      console.log(error);
      Alert.alert("Signup Failed", "Invalid or expired OTP");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        className="h-full"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
      >
        <View className="flex-1 justify-end px-6">
          <Image
            source={{
              uri:
                "https://cdn-icons-png.flaticon.com/512/5087/5087579.png" 
            }}
            className="w-28 h-28 self-center mb-6"
            resizeMode="contain"
          />
          {/* Title */}
          <Text className="text-3xl font-bold text-center mb-2">
            Verify OTP
          </Text>

          {/* Subtitle */}
          <Text className="text-center text-gray-500 mb-6">
            OTP sent to{" "}
            <Text className="font-medium text-black">{signupdata.email}</Text>
          </Text>

          {/* OTP Input */}
          <Text className="text-sm text-gray-600 mb-2">Enter OTP</Text>

          <TextInput
            value={otp}
            onChangeText={setOtp}
            placeholder="6-digit OTP"
            keyboardType="number-pad"
            maxLength={6}
            className="border border-gray-300 rounded-lg px-4 py-3 text-center text-lg tracking-widest mb-6"
          />

          {/* Submit Button */}
          <Pressable onPress={onSubmit} className="bg-black py-3 rounded-lg">
            <Text className="text-white text-center font-semibold text-lg">
              Verify & Continue
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
