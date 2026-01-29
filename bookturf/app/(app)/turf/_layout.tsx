import { Stack } from "expo-router";

export default function TurfLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index"  />
      <Stack.Screen name="[turfId]"  />
      <Stack.Screen name="book"  />
    </Stack>
  );
}
