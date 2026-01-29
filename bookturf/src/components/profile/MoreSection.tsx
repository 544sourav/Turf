// screens/MoreScreen.tsx
import React from "react";
import { View, Text } from "react-native";

import { moreMenuData } from "@/src/data/moreMenuData";
import { useRouter } from "expo-router";
import MenuItem from "../common/MenuItem";

export default function MoreSection() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white py-4">
      {/* Header */}
      <View className="px-5 pb-2 border-b border-gray-200">
        <Text className="text-gray-900 text-2xl font-bold">More</Text>
      </View>

      {/* Menu Card */}
      <View className="mx-4 mt-4 rounded-2xl overflow-hidden bg-white border border-gray-200">
        {moreMenuData.map((item, index) => (
          <MenuItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            onPress={() => {
              if (item.route) {
                router.push(item.route as any);
              } else if (item.id === "logout") {
                console.log("Handle logout here");
              }
            }}
            showDivider={index !== moreMenuData.length - 1}
          />
        ))}
      </View>
    </View>
  );
}

