import React, { useRef, useState } from "react";
import { View, FlatList, Image, Dimensions, Text } from "react-native";

const { width } = Dimensions.get("window");

const ImageSlider = ({ images }: { images: string[] }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <View className="w-full h-[350px]">
      <FlatList
        data={images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setActiveIndex(index);
        }}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item }}
            style={{ width, height: 350 }}
            resizeMode="cover"
          />
        )}
      />

      {/* Image Counter */}
      <View className="absolute bottom-4 right-4 bg-black/60 px-3 py-1 rounded-full">
        <Text className="text-white text-xs">
          {activeIndex + 1} / {images.length}
        </Text>
      </View>
    </View>
  );
};

export default ImageSlider;
