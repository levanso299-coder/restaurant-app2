import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <LinearGradient colors={["#FDE68A", "#E9D5FF"]} style={styles.header}>
        <View style={styles.topRow}>
          <Image
            source={{ uri: "https://i.pravatar.cc/100" }}
            style={styles.avatar}
          />

          <View>
            <Text style={styles.locationText}>Your Location</Text>
            <Text style={styles.location}>📍 Savar, Dhaka</Text>
          </View>

          <Ionicons name="notifications-outline" size={24} />
        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#fff" />
          <TextInput
            placeholder="Search your food"
            placeholderTextColor="#ddd"
            style={styles.input}
          />
          <MaterialIcons name="tune" size={20} color="#fff" />
        </View>
      </LinearGradient>

      {/* CATEGORY */}
      <View style={styles.categoryRow}>
        {["PIZZA", "BURGER", "DRINK", "RICE"].map((item, i) => (
          <View
            key={i}
            style={i === 0 ? styles.categoryActive : styles.category}
          >
            <Text style={i === 0 ? styles.catTextActive : styles.catText}>
              {item}
            </Text>
          </View>
        ))}
      </View>

      {/* BANNER */}
      <TouchableOpacity
        style={styles.banner}
        onPress={() => navigation.navigate("Order")}
      >
        <View>
          <Text style={styles.bannerTitle}>BURGER</Text>
          <Text style={{ color: "#fff" }}>Today's Hot offer</Text>
        </View>

        <Image
          source={require("../assets/images/burger.png")}
          style={styles.bannerImg}
        />
      </TouchableOpacity>

      {/* POPULAR */}
      <View style={styles.rowBetween}>
        <Text style={styles.title}>Popular Items</Text>
        <Text style={{ color: "#888" }}>View All</Text>
      </View>

      <View style={styles.foodRow}>
        <TouchableOpacity
          style={styles.foodCard}
          onPress={() => navigation.navigate("Order")}
        >
          <Image
            source={require("../assets/images/burger.png")}
            style={styles.foodImg}
          />
          <Text style={styles.foodName}>BURGER</Text>
        </TouchableOpacity>

        <View style={styles.foodCard}>
          <Image
            source={require("../assets/images/pizza.png")}
            style={styles.foodImg}
          />
          <Text style={styles.foodName}>PIZZA</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },

  header: {
    padding: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  avatar: { width: 40, height: 40, borderRadius: 20 },

  locationText: { color: "#777", fontSize: 12 },

  location: { fontWeight: "bold" },

  searchBox: {
    flexDirection: "row",
    backgroundColor: "#5B5FEF",
    padding: 12,
    borderRadius: 30,
    marginTop: 15,
    alignItems: "center",
  },

  input: { flex: 1, color: "#fff", marginHorizontal: 10 },

  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },

  category: {
    backgroundColor: "#eee",
    padding: 15,
    borderRadius: 12,
  },

  categoryActive: {
    backgroundColor: "#10B981",
    padding: 15,
    borderRadius: 12,
  },

  catText: { color: "#333" },

  catTextActive: { color: "#fff" },

  banner: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#111",
    margin: 20,
    padding: 20,
    borderRadius: 20,
  },

  bannerTitle: {
    color: "yellow",
    fontSize: 20,
    fontWeight: "bold",
  },

  bannerImg: { width: 90, height: 90 },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 10,
  },

  title: { fontSize: 18, fontWeight: "bold" },

  foodRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },

  foodCard: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 15,
    width: "48%",
  },

  foodImg: {
    width: "100%",
    height: 100,
    borderRadius: 10,
  },

  foodName: { marginTop: 5, fontWeight: "bold" },
});