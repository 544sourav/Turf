import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

interface BookingItem {
  status: string;
  trufName: string;
  date: string;
  time: string;
  mobile: string;
  billAmount: number;
  bookingDate: string;
}

interface BookingCardProps {
  item: BookingItem;
  onCancel?: (item: BookingItem) => void;
}

export default function BookingCard({ item, onCancel }: BookingCardProps) {
  const statusStyles =
    item.status === "Confirmed"
      ? { badge: "bg-green-100", text: "text-green-700", strip: "bg-green-500" }
      : item.status === "Pending"
        ? {
            badge: "bg-yellow-100",
            text: "text-yellow-700",
            strip: "bg-yellow-500",
          }
        : { badge: "bg-red-100", text: "text-red-700", strip: "bg-red-500" };

  const isCancellable =
    item.status === "Confirmed" || item.status === "Pending";

  return (
    <View className="flex-row bg-white m-4 rounded-2xl shadow border border-gray-200 overflow-hidden">
      {/* Left Status Strip */}
      <View className={`w-2 ${statusStyles.strip}`} />

      {/* Main Content */}
      <View className="flex-1 p-4">
        {/* Title Row */}
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-lg font-semibold">{item.trufName}</Text>

          <View className={`px-3 py-1 rounded-full ${statusStyles.badge}`}>
            <Text className={`text-xs font-medium ${statusStyles.text}`}>
              {item.status}
            </Text>
          </View>
        </View>

        {/* Info Grid */}
        <View className="flex-row flex-wrap mb-3">
          {/* Date */}
          <View className="w-1/2 flex-row items-center mb-2">
            <Ionicons
              name="calendar-outline"
              size={16}
              className="text-gray-600 mr-2"
            />
            <Text className="text-sm text-gray-700">{item.date}</Text>
          </View>

          {/* Time */}
          <View className="w-1/2 flex-row items-center mb-2">
            <Ionicons
              name="time-outline"
              size={16}
              className="text-gray-600 mr-2"
            />
            <Text className="text-sm text-gray-700">{item.time}</Text>
          </View>

          {/* Mobile */}
          <View className="w-1/2 flex-row items-center mb-2">
            <Ionicons
              name="call-outline"
              size={16}
              className="text-gray-600 mr-2"
            />
            <Text className="text-sm text-gray-700">{item.mobile}</Text>
          </View>

          {/* Bill */}
          <View className="w-1/2 flex-row items-center mb-2">
            <MaterialIcons
              name="currency-rupee"
              size={16}
              className="text-gray-600 mr-2"
            />
            <Text className="text-sm text-gray-700">{item.billAmount}</Text>
          </View>
        </View>

        {/* Footer Row */}
        <View className="flex-row justify-between items-center border-t border-gray-100 pt-3">
          <Text className="text-xs text-gray-500">
            Booked on {item.bookingDate}
          </Text>

          {isCancellable && (
            <TouchableOpacity
              onPress={() => onCancel && onCancel(item)}
              className="bg-red-500 px-4 py-2 rounded-lg"
            >
              <Text className="text-xs font-semibold text-white">Cancel</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}
