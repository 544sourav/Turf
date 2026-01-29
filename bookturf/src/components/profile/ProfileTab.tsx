import { View, Text, Image, Pressable } from "react-native";
import React from "react";
import { router } from "expo-router";

interface ProfileTabProps {
  profile: {
    userName: string;
    email: string;
    phone: string;
    image: string;
  };
}

export default function ProfileTab({ profile }: ProfileTabProps) {
  return (
    <View className="m-4 p-4 bg-white rounded-2xl shadow border border-gray-200">
      <View className="flex-row items-center">
        {/* Avatar */}
        <View className="w-24 h-24 rounded-full overflow-hidden border border-gray-300">
          <Image
            source={{
              uri: profile.image || "https://ui-avatars.com/api/?name=User",
            }}
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>

        {/* Info */}
        <View className="flex-1 ml-4">
          <Text className="text-lg font-bold text-gray-900">
            {profile.userName}
          </Text>

          <Text className="text-sm text-gray-600 mt-1">
            {profile.email}
          </Text>

          <Text className="text-sm text-gray-600 mt-1">
            {profile.phone}
          </Text>

          {/* Edit Button */}
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/(app)/editProfile",
              })
            }
            className=""
          >
            <Text className="text-green-600 font-medium">
              Edit Profile
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
