import { View, Text } from "react-native";
import React from "react";

export default function NotificationCard({ item }: { item: any }) {
  return (
    <View className="flex-row bg-white m-4 shadow border border-gray-200 rounded-2xl overflow-hidden ">

      {/* Accent line */}
      <View className="w-2 bg-green-500" />

      {/* Content */}
      <View className="flex-1 px-4 py-3">
        <Text className="font-semibold text-base text-gray-900">
          {item.title}
        </Text>

        <Text className="text-gray-600 text-sm mt-1" numberOfLines={2}>
          {item.message}
        </Text>

        <Text className="text-gray-400 text-xs mt-2">{item.date}</Text>
      </View>
    </View>
  );
}
