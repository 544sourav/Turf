import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import React, { memo } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/src/redux/store";


type HomeHeaderProps = {
  userlocation: string;
  postalcode: string;
};

function HomeHeader() {
    const { address, postalCode } = useSelector(
    (state: RootState) => state.location
  );
  return (
    <View className="w-full absolute top-0 left-0 right-0 z-10">
      {/* <View className="absolute top-0 left-0 right-0 z-10 h-11 bg-black" /> */}
      <View className="w-full bg-white px-4 pt-5 pb-4 border-b border-green-200 rounded-b-3xl absolute top-11 left-0 right-0 z-10">
        <View className="flex-row items-center">
          {/* Location Info */}
          <View className="flex-1">
            <View className="flex-row items-center gap-1">
              <Ionicons name="location-sharp" size={18} color="#22c55e" />
              <Text className="text-base font-semibold text-gray-900">
                {postalCode}
              </Text>
            </View>

            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              className="mt-1 text-sm text-gray-600 leading-5"
            >
              {address}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export default memo(HomeHeader);
