import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,

        tabBarStyle: {
          height: 50,
        },

        tabBarIconStyle: {
          marginTop: 5,
        },

        tabBarItemStyle: {
          justifyContent: "center",
          alignItems: "center",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="home" size={26} color={focused ? "#000" : "#999"} />
          ),
        }}
      />

      <Tabs.Screen
        name="bookings"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="bookmarks"
              size={26}
              color={focused ? "#000" : "#999"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="notifications"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="notifications"
              size={26}
              color={focused ? "#000" : "#999"}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="myProfile"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="person"
              size={26}
              color={focused ? "#000" : "#999"}
            />
          ),
        }}
      />
      
    </Tabs>
  );
}
