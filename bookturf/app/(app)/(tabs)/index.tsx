import * as Location from "expo-location";
import React, { useEffect, useMemo, useRef, useState } from "react";
import turfs from "../../../src/data/turfadata.json";
import BottomSheet, { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import TurfCard from "@/src/components/common/TurfCard";

import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MapView, { MapMarker, Marker } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { greenLightMapStyle } from "../../../src/data/mapstyle";
import BottomScroll from "@/src/components/homescreen/BottomScroll";
import HomeHeader from "@/src/components/homescreen/HomeHeader";
import { useDispatch } from "react-redux";
import { setLocationDetails } from "@/src/slices/locationSlice";
export default function HomeScreen() {
  const mapRef = useRef<MapView>(null);
  const markerRefs = useRef<Record<string, MapMarker | null>>({});
  const bottomSheetRef = useRef<BottomSheet | null>(null);


  const [region, setRegion] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  // const [address, setAddress] = useState<string>("");
  // const [postalCode, setPostalCode] = useState<string>("");
  const [selectedTurf, setSelectedTurf] = useState<any>(null);
  const dispatch = useDispatch();
  // const getUserLocationAndAddress = async () => {
  //   try {
  //     const { status } = await Location.requestForegroundPermissionsAsync();

  //     if (status !== "granted") return;

  //     const location = await Location.getCurrentPositionAsync({
  //       accuracy: Location.Accuracy.Highest,
  //     });

  //     const { latitude, longitude } = location.coords;

  //     const userRegion = {
  //       latitude,
  //       longitude,
  //       latitudeDelta: 0.01,
  //       longitudeDelta: 0.01,
  //     };

  //     setRegion(userRegion);
  //     mapRef.current?.animateToRegion(userRegion, 800);

  //     // Reverse Geocoding
  //     const geo = await Location.reverseGeocodeAsync({
  //       latitude,
  //       longitude,
  //     });
  //     console.log("address:", latitude, longitude);
  //     if (geo.length > 0) {
  //       console.log("geo:", geo);
  //       const place = geo[0];
  //       // const formattedAddress = `
  //       //   ${place.name || ""}, ${place.street || ""},${place.city || ""}, ${place.region || ""},${place.postalCode || ""},${place.country || ""}`.trim();
  //       const formattedAddress = [
  //         place.name,
  //         place.street,
  //         place.city,
  //         place.region,
  //         place.postalCode,
  //         place.country,
  //       ]
  //         .filter(Boolean)
  //         .join(", ");

  //       setPostalCode(place.postalCode || "");
  //       setAddress(formattedAddress);
  //     }

  //     setLoading(false);
  //   } catch (err) {
  //     console.log(err);
  //     setLoading(false);
  //   }
  // };
   const getUserLocationAndAddress = async () => {
     try {
       const { status } = await Location.requestForegroundPermissionsAsync();
       if (status !== "granted") return;

       const location = await Location.getCurrentPositionAsync({
         accuracy: Location.Accuracy.Highest,
       });

       const { latitude, longitude } = location.coords;

       const userRegion = {
         latitude,
         longitude,
         latitudeDelta: 0.01,
         longitudeDelta: 0.01,
       };

       setRegion(userRegion);
       mapRef.current?.animateToRegion(userRegion, 800);

       const geo = await Location.reverseGeocodeAsync({
         latitude,
         longitude,
       });

       let formattedAddress = "";
       let postal = "";

       if (geo.length > 0) {
         const place = geo[0];

         formattedAddress = [
           place.name,
           place.street,
           place.city,
           place.region,
           place.postalCode,
           place.country,
         ]
           .filter(Boolean)
           .join(", ");

         postal = place.postalCode || "";
       }

       //  Save everything in Redux
       dispatch(
         setLocationDetails({
           latitude,
           longitude,
           address: formattedAddress,
           postalCode: postal,
         })
       );

       setLoading(false);
     } catch (err) {
       console.log(err);
       setLoading(false);
     }
   };

  const onTurfSelect = (turf: any) => {
     setSelectedTurf(turf);

     const focusRegion = {
       latitude: turf.turflocation.latitude,
       longitude: turf.turflocation.longitude,
       latitudeDelta: 0.01,
       longitudeDelta: 0.01,
     };

     //  smooth map animation
     mapRef.current?.animateToRegion(focusRegion, 800);

     //  show marker popup
     setTimeout(() => {
       markerRefs.current[turf.id]?.showCallout();
     }, 500);

     //  lift bottom sheet a bit
     bottomSheetRef.current?.snapToIndex(1);
   };
  useEffect(() => {
    getUserLocationAndAddress();
  }, []);

  if (loading || !region) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  
  return (
    <SafeAreaView className="flex-1 bg-transparent">
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={region}
        showsUserLocation
        userInterfaceStyle="light"
        minZoomLevel={12}
        maxZoomLevel={18}
        showsMyLocationButton={false}
        customMapStyle={greenLightMapStyle}
      >
        {/* <Marker coordinate={region} title="You are here" /> */}
        {turfs.map((turf, index) => (
          <Marker
            key={index}
            ref={(ref) => {
              markerRefs.current[turf.id] = ref;
            }}
            coordinate={turf.turflocation}
            title={turf.turfname}
            description={turf.timings}
            pinColor={selectedTurf?.id === turf.id ? "#68B261" : "red"}
          />
        ))}
      </MapView>
      {/* <HomeHeader userlocation={address} postalcode={postalCode}  /> */}
      <HomeHeader/>
      <BottomScroll
        ref={bottomSheetRef}
        turfs={turfs}
        selectedTurf={selectedTurf}
        onSelectTurf={onTurfSelect}
      />

      {/* <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        index={0}
        enablePanDownToClose={false}
        handleIndicatorStyle={{
          backgroundColor: "#22c55e",
          width: 40,
        }}
      >
       
        <Text className="text-base font-semibold text-gray-900 px-4 py-2">
          Nearby Turfs
        </Text>

        <BottomSheetFlatList
          data={turfs}
          keyExtractor={(item:any) => item.id.toString()}
          renderItem={({ item }:{item:any}) => <TurfCard item={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      </BottomSheet> */}

      {/* Floating Button */}
      {/* <Pressable
        onPress={getUserLocationAndAddress}
        className="absolute bottom-36 right-5 bg-black px-4 py-3 rounded-full shadow-lg"
      >
        <Text className="text-white font-semibold text-sm">📍 Get Address</Text>
      </Pressable> */}

      {/* Address Card */}
      {/* {address !== "" && (
        <View className="absolute bottom-5 left-5 right-5 bg-white p-4 rounded-xl shadow-lg">
          <Text className="font-bold mb-1 text-base">Your Address</Text>
          <Text className="text-gray-700 text-sm">{address}</Text>
        </View>
      )} */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  map: {
    width: "100%",
    height: "100%",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
