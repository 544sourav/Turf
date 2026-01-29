import BookingCard from "@/src/components/bookings/BookingCard";
import Header from "@/src/components/common/Header";
import React from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Bookings() {
  const tempdata = [
    {
      id: "1",
      trufName: "Green field turf",
      time: "10:00 AM",
      date: "2023-10-01",
      mobile: "123-456-7890",
      billAmount: 500,
      bookingDate: "2023-09-25",
      status: "Confirmed",
    },
  ];

  const onCancel = (item: any) => {
    console.log(`Cancel booking with id: ${item.id}`);
  };

  return (
    <SafeAreaView className="flex-1 bg-transparent">
      <Header heading="My Bookings" />

      <FlatList
        data={tempdata}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookingCard item={item} onCancel={onCancel} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          tempdata.length === 0
            ? { flex: 1, justifyContent: "center" }
            : undefined
        }
        ListEmptyComponent={
          <Text className="text-center text-gray-500">
            No bookings available.
          </Text>
        }
      />
    </SafeAreaView>
  );
}
