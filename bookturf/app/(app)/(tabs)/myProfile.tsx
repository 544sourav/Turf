import { View, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/src/components/common/Header";
import ProfileTab from "@/src/components/profile/ProfileTab";
import MoreSection from "@/src/components/profile/MoreSection";

export default function MyProfile() {
  const profile = {
    userName: "John Doe",
    email: "john@example.com",
    phone: "+1234567890",
    image: "https://picsum.photos/536/354",
  };

  return (
    <SafeAreaView className="flex-1 bg-transparent">
      <Header heading="My Profile" />

      <ScrollView
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <ProfileTab profile={profile} />

        <View className="h-10" />

        <MoreSection />
        {/* <MoreSection />
        <MoreSection />
        <MoreSection /> */}
      </ScrollView>
    </SafeAreaView>
  );
}
