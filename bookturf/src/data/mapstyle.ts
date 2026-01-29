export const greenLightMapStyle = [
  // 🌍 Base land (light green)
  {
    elementType: "geometry",
    stylers: [{ color: "#e8f5e9" }],
  },

  // 📝 Labels
  {
    elementType: "labels.text.fill",
    stylers: [{ color: "#4a4a4a" }],
  },
  {
    elementType: "labels.text.stroke",
    stylers: [{ color: "#e8f5e9" }],
  },

  // 🛣 Roads (white)
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#ffffff" }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#d6e9dc" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#5f6368" }],
  },

  // 🚗 Highways (yellow)
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#fbbc04" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ color: "#e0a800" }],
  },

  // 🌊 Water (soft blue)
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#cfe8ff" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#4a6fa5" }],
  },

  // 🌳 Parks / greenery
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#c8e6c9" }],
  },

  // 🏢 POIs (minimal)
  {
    featureType: "poi",
    elementType: "geometry",
    stylers: [{ color: "#e8f5e9" }],
  },
  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [{ color: "#616161" }],
  },

  // 🚆 Transit
  {
    featureType: "transit.station",
    elementType: "geometry",
    stylers: [{ color: "#ffffff" }],
  },

  // 🏙 Boundaries
  {
    featureType: "administrative",
    elementType: "geometry.stroke",
    stylers: [{ color: "#bdbdbd" }],
  },

  // ❌ Hide POI icons (clean look)
  {
    featureType: "poi",
    elementType: "labels.icon",
    stylers: [{ visibility: "on" }],
  },
];
