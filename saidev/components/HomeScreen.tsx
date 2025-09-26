import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, Button, Alert, ScrollView, FlatList } from "react-native";

export default function HomeScreen({ navigation }: any) {
  const handleSignOut = () => {
    Alert.alert(
      "Sign Out", 
      "Are you sure you want to sign out?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Sign Out", 
          style: "destructive",
          onPress: () => navigation.replace("Login")
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/splash.png")}
        style={styles.topLeftImage} 
      />

      <Text style={styles.centerTitle}>
        Welcome to home
      </Text>

      <View style={styles.topRightButton}>
        <Button title="Sign Out 🚪" onPress={handleSignOut} color="#ff4444" />
      </View>
      
      <View style={styles.line}></View>
      
      <View style={styles.bottomSection}>
        <Text style={styles.appName}>MY PERSONALIZED APP NAME IS SAIDEV</Text>
        <Text style={styles.welcomeText}>You are successfully logged in!</Text>
        
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          <Text style={styles.scrollItemText}>home</Text>
          <Text style={styles.scrollItemText}>section 2</Text>
          <Text style={styles.scrollItemText}>section 3</Text>
          <Text style={styles.scrollItemText}>section 4</Text>
          <Text style={styles.scrollItemText}>section 5</Text>
        </ScrollView>
        
        <FlatList
          data={[{ key: 'Apple' }, { key: 'Banana' }, { key: 'fruit' }]}
          renderItem={({ item }) => <Text style={styles.scrollItemText}>{item.key}</Text>}
          keyExtractor={item => item.key}
          style={styles.flatList}
        />
      </View>
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    paddingTop: 20,
  },
  topLeftImage: {
    position: "absolute",
    top: 50,
    left: 20,
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  topRightButton: {
    position: "absolute",
    top: 50,
    right: 20,
  },
  centerTitle: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    color: "#333",
  },
  line: {
    position: "absolute",
    top: 120,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "#000000",
    shadowColor: "blue",
  },
  bottomSection: {
    position: "absolute",
    top: 140,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "flex-start",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  appName: {
    color: "#007AFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  welcomeText: {
    color: "#666",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  scrollView: {
    maxHeight: 150,
    width: "100%",
    marginBottom: 20,
  },
  scrollContent: {
    alignItems: "center",
    paddingVertical: 10,
  },
  scrollItemText: {
    fontSize: 20,
    marginVertical: 5,
    textAlign: "center",
    color: "#333",
  },
  flatList: {
    maxHeight: 100,
    width: "100%",
    
  },
});