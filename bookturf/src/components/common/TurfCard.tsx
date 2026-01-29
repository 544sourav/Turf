import { View, Text, Pressable } from "react-native";
import React from "react";
import { router } from "expo-router";

export default function TurfCard({
  item,
  onPress,
  isActive = false,
}: {
  item: any;
  onPress?: () => void;
  isActive?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: "#d1fae5" }}
      className="mx-3 my-2"
    >
      <View
        className={`rounded-2xl p-4 shadow-sm border ${
          isActive ? "bg-green-50 border-green-500" : "bg-white border-gray-200"
        }`}
      >
        {/* Header */}
        <View className="flex-row justify-between items-start">
          <View className="flex-1 pr-3">
            <Text
              numberOfLines={1}
              className="text-base font-semibold text-gray-900"
            >
              {item.turfname}
            </Text>
            <Text className="text-xs text-gray-500 mt-0.5">
              {item?.distance} km away
            </Text>
          </View>

          <View className="items-end">
            <Text className="text-sm font-bold text-green-600">
              ₹{item?.pricePerHour}
            </Text>
            <Text className="text-xs text-gray-500">per hour</Text>
          </View>
        </View>

        {/* Divider */}
        <View className="h-[1px] bg-gray-100 my-3" />

        {/* Timings */}
        <Text className="text-xs text-gray-600"> {item.timings}</Text>

        {/* Actions */}
        <View className="mt-4 flex-row justify-between gap-3">
          <Pressable
            className="flex-1 border border-green-500 rounded-xl py-2 items-center"
            onPress={() =>
              router.push({
                pathname: "/(app)/turf/[turfid]",
                params: { turfid: item.id },
              })
            }
          >
            <Text className="text-green-600 font-semibold text-sm">
              View Details
            </Text>
          </Pressable>

          <Pressable
            className="flex-1 bg-green-500 rounded-xl py-2 items-center"
            onPress={() =>
              router.push({
                pathname: "/turf/book",
                params: { turfId: item.id },
              })
            }
          >
            <Text className="text-white font-semibold text-sm">Book Now</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}
