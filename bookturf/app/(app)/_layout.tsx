import { setIsSignedIn } from "@/src/slices/authSlice";
import { getToken } from "@/src/utils/storage";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";

SplashScreen.preventAutoHideAsync();

export default function Layout() {
  const dispatch = useDispatch();
  const { isSignedIn } = useSelector((state: any) => state.auth);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = await getToken();
        console.log("Retrieved token:", token);

        if (token) {
          dispatch(setIsSignedIn(true));
        }
      } catch (error) {
        console.log("Auth init error:", error);
      } finally {
        setLoading(false);
        await SplashScreen.hideAsync();
      }
    };

    initAuth();
  }, [dispatch]);

  // render nothing while splash is visible
  if (loading) return null;

  return (
    <Stack  >
      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="turf" options={{ headerShown: false }} />
        

      </Stack.Protected>

      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="signup" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="verifyOTP" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
