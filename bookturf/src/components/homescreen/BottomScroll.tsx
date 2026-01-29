import { Ionicons } from "@expo/vector-icons";
import BottomSheet, { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { router } from "expo-router";
import React, { forwardRef, useMemo } from "react";
import { Pressable, Text, View } from "react-native";
import TurfCard from "../common/TurfCard";

const BottomScroll = forwardRef(
  ({ turfs, selectedTurf, onSelectTurf }: any, ref: any) => {
    const snapPoints = useMemo(() => ["22%", "40%"], []);

    return (
      <BottomSheet
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        enableOverDrag={false}
        handleIndicatorStyle={{
          backgroundColor: "#22c55e",
          width: 48,
          height: 4,
          borderRadius: 999,
        }}
        backgroundStyle={{ backgroundColor: "#ffffff" }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 py-3 border-b border-gray-200">
          <Text className="text-lg font-semibold text-gray-900">
            Nearby Turfs
          </Text>

          {/* Right actions */}
          <Pressable
            className="flex-row items-center gap-1 px-3 py-1.5 rounded-full bg-gray-100 active:bg-gray-200"
            onPress={() =>
              router.push({
                pathname: "/(app)/turf",
              })
            }
          >
            <Ionicons name="grid-outline" size={16} color="#111827" />
            <Text className="text-sm font-medium text-gray-900">View All</Text>
          </Pressable>
          {/* <View className="flex-row items-center gap-2">
            <Pressable className="flex-row items-center gap-1 px-3 py-1.5 rounded-full bg-gray-100 active:bg-gray-200">
              <Ionicons name="search" size={16} color="#111827" />
              <Text className="text-sm font-medium text-gray-900">Search</Text>
            </Pressable>
          </View> */}
        </View>

        {/* List */}
        <BottomSheetFlatList
          data={turfs}
          keyExtractor={(item: any) => item.id.toString()}
          renderItem={({ item }: any) => (
            <TurfCard
              item={item}
              isActive={selectedTurf?.id === item.id}
              onPress={() => onSelectTurf(item)}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingVertical: 12,
            paddingBottom: 28,
          }}
        />
      </BottomSheet>
    );
  }
);

BottomScroll.displayName = "BottomScroll";
export default BottomScroll;
