import Header from "@/src/components/common/Header";
import NotificationCard from "@/src/components/notifications/NotificationCard";
import { FlatList, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Notifications() {
  const notifications = [
    {
      id: "1",
      title: "New Booking Confirmed",
      message:
        "Your booking at Green field turf has been confirmed for 10:00 AM on 2023-10-01.",
      date: "2023-09-25",
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-transparent">
      <Header heading="Notifications" />

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NotificationCard item={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          notifications.length === 0
            ? { flex: 1, justifyContent: "center" }
            : undefined
        }
        ListEmptyComponent={
          <Text className="text-center text-gray-500">
            No notifications available.
          </Text>
        }
      />
    </SafeAreaView>
  );
}
