import React, { useState, useEffect, useMemo, memo } from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import {
  GestureHandlerRootView,
  GestureDetector,
  Gesture,
} from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  interpolate,
  Extrapolation,
  withSequence,
} from "react-native-reanimated";

// --- Configuration ---
const CARD_HEIGHT = 100;
const CARD_MARGIN = 12;
const CARD_OFFSET = CARD_HEIGHT + CARD_MARGIN; // 112px
const SWIPE_THRESHOLD = -50;
const ANIM_DURATION = 300;

// --- Mock Data ---
const generateData = () => [
  {
    id: "1",
    company: "VIL",
    desc: "Miss Blake Murazik",
    amount: "200",
    status: "DUE TODAY",
    color: "#D32F2F",
    logo: "https://logo.clearbit.com/vodafoneidea.com",
  },
  {
    id: "2",
    company: "HDFC Bank",
    desc: "XXXX XXXX 5948",
    amount: "45,000",
    status: "DUE TODAY",
    color: "#D32F2F",
    logo: "https://logo.clearbit.com/hdfcbank.com",
  },
  {
    id: "3",
    company: "BESCOM",
    desc: "Kurt Orn",
    amount: "200",
    status: "due",
    color: "#F57C00",
    logo: "https://play-lh.googleusercontent.com/sw0hN4e1iBdw4yz55T0kR-yA2CdsC7vJ2yVVB8OlcPrGfsQ7D4WvWzQzRzCjH_F8rw=w240-h480-rw",
    flipConfig: true,
  },
  {
    id: "4",
    company: "AIRTEL",
    desc: "Rajinder Kaur",
    amount: "1.94L",
    status: "due in 3 days",
    color: "#555555",
    logo: "https://logo.clearbit.com/airtel.in",
  },
  {
    id: "5",
    company: "SBI",
    desc: "XXXX 1236",
    amount: "2.15L",
    status: "OVERDUE",
    color: "#D32F2F",
    logo: "https://logo.clearbit.com/sbi.co.in",
  },
  {
    id: "6",
    company: "JIO",
    desc: "Fiber Postpaid",
    amount: "999",
    status: "due",
    color: "#F57C00",
    logo: "https://logo.clearbit.com/jio.com",
  },
  {
    id: "7",
    company: "ACT",
    desc: "Internet",
    amount: "1,200",
    status: "due",
    color: "#F57C00",
    logo: "https://logo.clearbit.com/act.in",
  },
];

// --- Optimized Components ---

// 1. MEMOIZED: Prevents re-renders during gesture
const FlippingTag = memo(({ text, color, shouldFlip }) => {
  const rotation = useSharedValue(0);
  useEffect(() => {
    if (shouldFlip) {
      rotation.value = 0;
      rotation.value = withSequence(
        withTiming(90, { duration: 150 }),
        withTiming(0, { duration: 150 }),
      );
    }
  }, [shouldFlip]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotateX: `${rotation.value}deg` }],
    color: color,
  }));
  return (
    <Animated.Text style={[styles.statusText, animatedStyle]}>
      {text}
    </Animated.Text>
  );
});

// 2. MEMOIZED: The heavy lifter. We only re-render if item.id changes.
const BillCard = memo(
  ({ item, isTop }) => (
    <View style={styles.cardInnerContent}>
      <View style={styles.leftSection}>
        <View style={styles.logoContainer}>
          <Image
            source={{ uri: item.logo || "https://via.placeholder.com/50" }}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.companyText}>{item.company}</Text>
          <Text style={styles.descText}>{item.desc}</Text>
        </View>
      </View>
      <View style={styles.rightSection}>
        <TouchableOpacity style={styles.payButton} activeOpacity={0.8}>
          <Text style={styles.payButtonText}>Pay ₹{item.amount}</Text>
        </TouchableOpacity>
        <FlippingTag
          text={item.status}
          color={item.color}
          shouldFlip={isTop && item.flipConfig}
        />
      </View>
    </View>
  ),
  (prev, next) => {
    // Custom comparison to ensure strict equality check
    return prev.item.id === next.item.id && prev.isTop === next.isTop;
  },
);

// --- MAIN CAROUSEL ---

const VerticalCarousel = ({ data }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const translationY = useSharedValue(0);

  // 3. USEMEMO: Prevent array recalculation on every touch frame
  const visibleItems = useMemo(
    () => [
      data[currentIndex % data.length], // Index 0: Top
      data[(currentIndex + 1) % data.length], // Index 1: Bottom
      data[(currentIndex + 2) % data.length], // Index 2: Stack 1
      data[(currentIndex + 3) % data.length], // Index 3: Stack 2 (Incoming)
    ],
    [currentIndex, data],
  );

  const handleNext = () => {
    setCurrentIndex((prev) => prev + 1);
    translationY.value = 0;
  };

  const gesture = Gesture.Pan()
    .onUpdate((e) => {
      if (e.translationY < 0) {
        translationY.value = e.translationY;
      } else {
        translationY.value = e.translationY * 0.1;
      }
    })
    .onEnd((e) => {
      if (e.translationY < SWIPE_THRESHOLD) {
        translationY.value = withTiming(
          -CARD_OFFSET,
          { duration: ANIM_DURATION },
          () => {
            runOnJS(handleNext)();
          },
        );
      } else {
        translationY.value = withSpring(0);
      }
    });

  return (
    <GestureDetector gesture={gesture}>
      <View style={styles.carouselContainer} removeClippedSubviews={true}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>UPCOMING BILLS ({data.length})</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>view all {">"}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.cardsWrapper}>
          <View style={[styles.cardContainer, styles.deepStackLayer]} />

          {visibleItems
            .map((item, localIndex) => {
              const animatedStyle = useAnimatedStyle(() => {
                const y = translationY.value;

                // --- ORIGINAL INTERPOLATION LOGIC PRESERVED ---
                if (localIndex === 0) {
                  return {
                    transform: [
                      {
                        translateY: interpolate(
                          y,
                          [0, -CARD_OFFSET],
                          [0, -15],
                          Extrapolation.CLAMP,
                        ),
                      },
                      {
                        scale: interpolate(
                          y,
                          [0, -CARD_OFFSET],
                          [1, 0.9],
                          Extrapolation.CLAMP,
                        ),
                      },
                    ],
                    opacity: interpolate(y, [0, -CARD_OFFSET], [1, 0.5]),
                    zIndex: 2,
                  };
                } else if (localIndex === 1) {
                  return {
                    transform: [
                      {
                        translateY: interpolate(
                          y,
                          [0, -CARD_OFFSET],
                          [CARD_OFFSET, 0],
                          Extrapolation.CLAMP,
                        ),
                      },
                      { scale: 1 },
                    ],
                    zIndex: 3,
                  };
                } else if (localIndex === 2) {
                  return {
                    transform: [
                      {
                        translateY: interpolate(
                          y,
                          [0, -CARD_OFFSET],
                          [CARD_OFFSET + 12, CARD_OFFSET],
                          Extrapolation.CLAMP,
                        ),
                      },
                      {
                        scale: interpolate(
                          y,
                          [0, -CARD_OFFSET],
                          [0.95, 1],
                          Extrapolation.CLAMP,
                        ),
                      },
                    ],
                    zIndex: 1,
                  };
                } else if (localIndex === 3) {
                  return {
                    transform: [
                      {
                        translateY: interpolate(
                          y,
                          [0, -CARD_OFFSET],
                          [CARD_OFFSET + 24, CARD_OFFSET + 12],
                          Extrapolation.CLAMP,
                        ),
                      },
                      {
                        scale: interpolate(
                          y,
                          [0, -CARD_OFFSET],
                          [0.9, 0.95],
                          Extrapolation.CLAMP,
                        ),
                      },
                    ],
                    opacity: interpolate(y, [0, -CARD_OFFSET], [0, 1]),
                    zIndex: 0,
                  };
                }
                return {};
              });

              return (
                <Animated.View
                  key={`slot-${localIndex}`}
                  // 4. PERFORMANCE: Hardware Texture for Android
                  renderToHardwareTextureAndroid={true}
                  style={[
                    styles.cardContainer,
                    styles.absoluteCard,
                    animatedStyle,
                  ]}
                >
                  <BillCard item={item} isTop={localIndex === 0} />
                </Animated.View>
              );
            })
            .reverse()}
        </View>
      </View>
    </GestureDetector>
  );
};

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setTimeout(() => setData(generateData()), 100);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#F5F5F7" />
        <View style={styles.screenContent}>
          {data.length > 0 && <VerticalCarousel data={data} />}
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

// --- Styles (Unchanged) ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F7" },
  screenContent: { flex: 1, padding: 16, justifyContent: "center" },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
    paddingHorizontal: 4,
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#9E9E9E",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  viewAll: { fontSize: 14, color: "#333", fontWeight: "600" },
  carouselContainer: { marginBottom: 30 },
  cardsWrapper: { height: 260, position: "relative" },

  cardContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    height: 110,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#FAFAFA",
  },

  absoluteCard: { position: "absolute", top: 0, left: 0, right: 0 },

  deepStackLayer: {
    position: "absolute",
    top: 135,
    left: "5%",
    width: "90%",
    transform: [{ scale: 0.9 }],
    opacity: 0.4,
    zIndex: -1,
    backgroundColor: "#FFF",
  },

  cardInnerContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  leftSection: { flexDirection: "row", alignItems: "center", flex: 1 },
  logoContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  logo: { width: 28, height: 28 },
  textContainer: { flex: 1 },
  companyText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#000",
    marginBottom: 4,
  },
  descText: { fontSize: 12, color: "#888", fontWeight: "500" },
  rightSection: { alignItems: "flex-end" },
  payButton: {
    backgroundColor: "#111",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    marginBottom: 8,
  },
  payButtonText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  statusText: {
    fontSize: 11,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});
