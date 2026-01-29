import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface MenuItemProps {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  onPress?: () => void;
  showDivider?: boolean;
}

export default function MenuItem({
  icon,
  label,
  onPress,
  showDivider = true,
}: MenuItemProps) {
  return (
    <>
      <TouchableOpacity
        onPress={onPress}
        className="flex-row items-center px-5 py-4 bg-white"
        activeOpacity={0.7}
      >
        {/* Left Icon */}
        <Ionicons name={icon} size={22} color="#22c55e" />
        {/* green-500 */}

        {/* Label */}
        <Text className="ml-4 text-gray-900 text-base flex-1">{label}</Text>

        {/* Right Arrow */}
        <Ionicons name="chevron-forward" size={20} color="#22c55e" />
      </TouchableOpacity>

      {showDivider && <View className="h-[1px] bg-gray-200 ml-12" />}
    </>
  );
}

