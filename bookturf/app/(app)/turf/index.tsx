import React, { useCallback, useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


import HomeHeader from "@/src/components/homescreen/HomeHeader";
import TurfCard from "@/src/components/common/TurfCard";
import localTurfs from "@/src/data/turfadata.json";

type TurfLocation = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

type Turf = {
  id: number;
  turfname: string;
  timings: string;
  turflocation: TurfLocation;
};

export default function TurfHome() {
  const [turfs, setTurfs] = useState<Turf[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * 🔹 Single fetch function (JSON now, API later)
   */
  const fetchTurfs = async () => {
    try {
      setLoading(true);
      setError(null);

      // ✅ CURRENT
      setTurfs(localTurfs as Turf[]);

      // 🔁 FUTURE API
      // const res = await fetch("https://api.example.com/turfs");
      // const data: Turf[] = await res.json();
      // setTurfs(data);
    } catch (err) {
      setError("Unable to load turfs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTurfs();
  }, []);

  /**
   * 🔹 Search by turf name
   */
  const filteredTurfs = useMemo(() => {
    return turfs.filter((turf) =>
      turf.turfname.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, turfs]);

  /**
   * 🔹 Optimized render
   */
  const renderItem = useCallback(
    ({ item }: { item: Turf }) => <TurfCard item={item} />,
    []
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <HomeHeader />

      {/* Search */}
      <View className="px-2 mt-28">
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search turfs..."
          className="w-full p-4 border border-gray-300 rounded-lg"
        />
      </View>

      {/* Error */}
      {error && (
        <View className="items-center mt-4">
          <Text className="text-red-500">{error}</Text>
        </View>
      )}

      {/* Turf List */}
      <FlatList
        data={filteredTurfs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 6, paddingTop: 12 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          !loading ? (
            <View className="items-center mt-10">
              <Text>No turfs found</Text>
            </View>
          ) : null
        }
      />

      {/* Loading Overlay */}
      {loading && (
        <View className="absolute inset-0 items-center justify-center bg-white/60">
          <Text>Loading...</Text>
        </View>
      )}
    </SafeAreaView>
  );
}
