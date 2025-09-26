import { StyleSheet, View } from "react-native";

export default function Background() {
  return (
    <View style={styles.container}>
      <View style={styles.gradient} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#000000", // container
  },
  gradient: {
    flex: 1,
    // Beautiful gradient background for React Native
    backgroundColor: "#1c1c1e", // gradient
  },
});