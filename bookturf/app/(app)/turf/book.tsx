import { View, Text, Pressable, ScrollView } from "react-native";
import React, { useMemo, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { turfDetailedData } from "@/src/data/turfdetails";
import { Ionicons } from "@expo/vector-icons";

/* ---------- Utils ---------- */
const getNextThreeDates = () =>
  Array.from({ length: 3 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      id: i,
      date: d,
      day: d.getDate(),
      label: d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
      }),
    };
  });

const TIME_SLOTS = [
  { time: "6:00 AM - 7:00 AM", price: 900 },
  { time: "7:00 AM - 8:00 AM", price: 1000 },
  { time: "8:00 AM - 9:00 AM", price: 1100 },
  { time: "5:00 PM - 6:00 PM", price: 1200 },
  { time: "6:00 PM - 7:00 PM", price: 1400 },
];

const CONVENIENCE_FEE = 49;
const GST_RATE = 0.18;

export default function BookTurf() {
  const { turfId } = useLocalSearchParams();
  const turf = turfDetailedData.find((t) => t.id === Number(turfId));
  const router = useRouter();

  const availableDates = useMemo(getNextThreeDates, []);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<
    (typeof TIME_SLOTS)[0] | null
  >(null);

  const gstAmount = selectedSlot
    ? Math.round(selectedSlot.price * GST_RATE)
    : 0;

  const total = selectedSlot?.price
    ? selectedSlot.price + gstAmount + CONVENIENCE_FEE
    : 0;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 220 }}
        className="px-4"
      >
        {/* HEADER */}
        <View className="mt-4 mb-6">
          <View className="flex-row justify-between items-center">
            <Text className="text-2xl font-extrabold">{turf?.turfname}</Text>

            <Pressable className="flex-row items-center"
              onPress={()=>{router.push(`/turf/${turf?.id}`)}}
            >
              <Text className="text-sm font-medium mr-1 text-green-700">View Details</Text>
              <Ionicons name="arrow-forward" size={16} color="green" />
            </Pressable>
          </View>

          <Text className="text-gray-500 mt-1">
            1 Hour Slot • Instant Confirmation
          </Text>
        </View>

        {/* DATE */}
        <Text className="text-lg font-semibold mb-3">Select Date</Text>

        <View className="flex-row justify-between mb-8">
          {availableDates.map((d) => {
            const active = selectedDate === d.id;

            return (
              <Pressable
                key={d.id}
                onPress={() => {
                  setSelectedDate(d.id);
                  setSelectedSlot(null);
                }}
                className={`flex-1 mx-1 rounded-2xl p-4 items-center border ${
                  active
                    ? "bg-green-500 border-green-500"
                    : "bg-white border-gray-200"
                }`}
              >
                <Text
                  className={`text-2xl font-extrabold ${
                    active ? "text-white" : "text-gray-900"
                  }`}
                >
                  {d.day}
                </Text>
                <Text
                  className={`text-xs mt-1 ${
                    active ? "text-white" : "text-gray-500"
                  }`}
                >
                  {d.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* SLOTS */}
        {selectedDate !== null && (
          <>
            <Text className="text-lg font-semibold mb-3">Available Slots</Text>

            {TIME_SLOTS.map((slot) => {
              const active = selectedSlot?.time === slot.time;

              return (
                <Pressable
                  key={slot.time}
                  onPress={() => setSelectedSlot(slot)}
                  className={`mb-3 rounded-2xl p-4 border flex-row justify-between items-center ${
                    active
                      ? "bg-black border-black"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <View>
                    <Text
                      className={`font-semibold ${
                        active ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {slot.time}
                    </Text>
                    <Text
                      className={`text-xs mt-1 ${
                        active ? "text-gray-300" : "text-gray-500"
                      }`}
                    >
                      60 minutes
                    </Text>
                  </View>

                  <Text
                    className={`font-bold ${
                      active ? "text-white" : "text-gray-900"
                    }`}
                  >
                    ₹{slot.price}
                  </Text>
                </Pressable>
              );
            })}
          </>
        )}

        {/* PRICE BREAKUP */}
        {selectedSlot && (
          <View className="mt-6 bg-white rounded-2xl p-4 border border-gray-200">
            <Text className="font-semibold mb-3">Price Breakdown</Text>

            <View className="flex-row justify-between mb-2">
              <Text className="text-gray-600">Slot Price</Text>
              <Text>₹{selectedSlot.price}</Text>
            </View>

            <View className="flex-row justify-between mb-2">
              <Text className="text-gray-600">GST (18%)</Text>
              <Text>₹{gstAmount}</Text>
            </View>

            <View className="flex-row justify-between mb-2">
              <Text className="text-gray-600">Convenience Fee</Text>
              <Text>₹{CONVENIENCE_FEE}</Text>
            </View>

            <View className="h-[1px] bg-gray-200 my-2" />

            <View className="flex-row justify-between">
              <Text className="font-bold">Total Payable</Text>
              <Text className="font-bold">₹{total}</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* CTA */}
      <View className="absolute bottom-0 w-full bg-white px-4 py-4 border-t border-gray-200">
        <Pressable
          disabled={!selectedSlot}
          onPress={() => {
            if (selectedSlot) {
              alert(
                `Booking Confirmed!\n\n${selectedSlot.time}\nTotal: ₹${total}`
              );
              router.back();
            }
          }}
          className={`rounded-xl py-4 items-center ${
            selectedSlot ? "bg-green-500" : "bg-gray-300"
          }`}
        >
          <Text className="text-white font-semibold text-base">
            Pay ₹{total || "--"}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
