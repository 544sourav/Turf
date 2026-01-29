import { View, Text, Pressable } from "react-native";
import React, { memo } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { turfDetailedData } from "../../../src/data/turfdetails";
import { SafeAreaView } from "react-native-safe-area-context";
import ImageSlider from "@/src/components/common/ImageSlider";
import { ScrollView } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";
import Chips from "@/src/components/common/Chips";
import Card from "@/src/components/common/Card";

/* ---------- Small reusable icon wrapper ---------- */
const IconBox = memo(({ name }: { name: any }) => (
  <View className="w-9 h-9 rounded-full bg-gray-100 items-center justify-center mr-3">
    <Ionicons name={name} size={18} color="black" />
  </View>
));

IconBox.displayName = "IconBox";

/* ---------- Turf Details Screen ---------- */

export default function TurfDetails() {
  const { turfid } = useLocalSearchParams();
  const router = useRouter();

  const turfId = Number(Array.isArray(turfid) ? turfid[0] : turfid);
  const turf = turfDetailedData.find((t) => t.id === turfId);

  if (!turf) return null;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }}
      >
        {/* IMAGE */}
        <View className="relative">
          <ImageSlider images={turf.images} />

          {/* HEADER ICONS */}
          <View className="absolute top-5 left-0 right-0 px-4 flex-row justify-between z-50">
            <Pressable
              onPress={() => router.back()}
              className="bg-white/90 p-2 rounded-full shadow-md"
            >
              <Ionicons name="chevron-back" size={22} />
            </Pressable>

            <View className="flex-row gap-x-3">
              <Pressable className="bg-white/90 p-2 rounded-full shadow-md">
                <Ionicons name="share-outline" size={22} />
              </Pressable>
              <Pressable className="bg-white/90 p-2 rounded-full shadow-md">
                <Ionicons name="heart-outline" size={22} />
              </Pressable>
            </View>
          </View>
        </View>

        {/* CONTENT */}
        <View className="px-4 pt-4">
          {/* TITLE */}
          <Text className="text-2xl font-extrabold text-gray-900">
            {turf.turfname}
          </Text>

          {/* RATING */}
          <View className="flex-row items-center mt-2">
            <Ionicons name="star" size={16} color="#facc15" />
            <Text className="ml-1 font-medium">
              {turf.ratingSummary.average}
            </Text>
            <Text className="text-gray-500 ml-1">
              ({turf.ratingSummary.totalReviews} reviews)
            </Text>
          </View>

          {/* LOCATION */}
          <View className="flex-row items-center my-2">
            <Ionicons name="location-outline" size={16} color="gray" />
            <Text className="ml-1 text-gray-600">
              {turf.address.area}, {turf.address.city}
            </Text>
          </View>

          {/* QUICK INFO */}
          <Card>
            <View className="flex-row justify-between">
              <View className="items-center flex-1">
                <IconBox name="football-outline" />
                <Text className="text-sm text-gray-600 text-center mt-2">
                  {turf.sportsAvailable.join(", ")}
                </Text>
              </View>

              <View className="items-center flex-1">
                <IconBox name="people-outline" />
                <Text className="text-sm text-gray-600 text-center mt-2">
                  {turf.capacity}
                </Text>
              </View>

              <View className="items-center flex-1">
                <IconBox name="leaf-outline" />
                <Text className="text-sm text-gray-600 text-center mt-2">
                  {turf.groundType}
                </Text>
              </View>
            </View>
          </Card>

          {/* AMENITIES */}
          <Card>
            <Text className="text-lg font-semibold mb-3">Amenities</Text>
            <View className="flex-row flex-wrap">
              {turf.amenities.map((a, i) => (
                <Chips key={i} a={a} />
              ))}
            </View>
          </Card>

          {/* RULES */}
          <Card>
            <Text className="text-lg font-semibold mb-3">House Rules</Text>
            {turf.rules.map((r, i) => (
              <View key={i} className="flex-row items-center mb-3">
                <IconBox name="alert-circle-outline" />
                <Text className="text-gray-700 flex-1">{r}</Text>
              </View>
            ))}
          </Card>

          {/* PRICING */}
          <View className="bg-black rounded-2xl p-5 mb-6">
            <Text className="text-white text-lg font-semibold mb-3">
              Pricing
            </Text>

            <View className="flex-row justify-between mb-2">
              <Text className="text-gray-300">Weekday</Text>
              <Text className="text-white font-semibold">
                ₹{turf.pricingDetails.weekdayPrice}
              </Text>
            </View>

            <View className="flex-row justify-between mb-2">
              <Text className="text-gray-300">Weekend</Text>
              <Text className="text-white font-semibold">
                ₹{turf.pricingDetails.weekendPrice}
              </Text>
            </View>

            <View className="flex-row justify-between">
              <Text className="text-gray-300">Deposit</Text>
              <Text className="text-white font-semibold">
                ₹{turf.pricingDetails.refundableDeposit}
              </Text>
            </View>
          </View>

          {/* CONTACT */}
          <Card>
            <Text className="text-lg font-semibold mb-3">Contact</Text>
            <View className="flex-row items-center mb-3">
              <IconBox name="call-outline" />
              <Text className="text-gray-700">{turf.contact.phone}</Text>
            </View>

            <View className="flex-row items-center">
              <IconBox name="mail-outline" />
              <Text className="text-gray-700">{turf.contact.email}</Text>
            </View>
          </Card>
        </View>
      </ScrollView>

      {/* FIXED CTA */}
      <View className="absolute bottom-0 w-full bg-white px-4 py-3 shadow-lg">
        <Pressable
          className="bg-green-500 rounded-xl py-3 items-center"
          onPress={() =>
            router.push({
              pathname: "/turf/book",
              params: { turfId: turf.id },
            })
          }
        >
          <Text className="text-white font-semibold text-base">
            Book Now
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
