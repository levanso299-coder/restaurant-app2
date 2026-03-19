import { Feather, Ionicons } from "@expo/vector-icons";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { LinearGradient } from "expo-linear-gradient";
import {
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function CartScreen() {
  const tabHeight = useBottomTabBarHeight();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: tabHeight + 20 }}
    >
      {/* HEADER */}
      <LinearGradient colors={["#FDE68A", "#E9D5FF"]} style={styles.header}>
        <View style={styles.headerRow}>
          <Ionicons name="arrow-back" size={22} />
          <Text style={styles.headerTitle}>Shopping Cart</Text>
          <Feather name="trash-2" size={22} />
        </View>
      </LinearGradient>

      {/* IMAGE */}
      <View style={styles.imageBox}>
        <Image
          source={require("../assets/images/burger.png")}
          style={styles.mainImage}
        />

        {/* DISCOUNT */}
        <View style={styles.discount}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>10% OFF</Text>
        </View>

        {/* SMALL IMAGES */}
        <View style={styles.thumbRow}>
          {[1, 2, 3].map((i) => (
            <Image
              key={i}
              source={require("../assets/images/burger.png")}
              style={styles.thumb}
            />
          ))}
        </View>
      </View>

      {/* INFO */}
      <View style={styles.info}>
        <View style={styles.rowBetween}>
          <Text style={styles.foodName}>BURGER</Text>
          <Text style={styles.price}>$28</Text>
        </View>

        <Text style={styles.rating}>⭐ 4.9 (3k+ Rating)</Text>

        {/* QUANTITY */}
        <View style={styles.qtyRow}>
          <TouchableOpacity style={styles.qtyBtn}>
            <Text>-</Text>
          </TouchableOpacity>

          <Text style={{ marginHorizontal: 10 }}>02</Text>

          <TouchableOpacity style={styles.qtyBtn}>
            <Text>+</Text>
          </TouchableOpacity>
        </View>

        {/* ADDRESS */}
        <View style={styles.addressBox}>
          <Ionicons name="location-outline" size={20} />
          <View>
            <Text style={{ fontWeight: "bold" }}>Delivery Address</Text>
            <Text style={{ color: "#555" }}>Dhaka, Bangladesh</Text>
          </View>

          <TouchableOpacity style={styles.editBtn}>
            <Feather name="edit" size={18} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* PAYMENT */}
        <View style={styles.paymentRow}>
          <Text style={{ fontWeight: "bold" }}>Payment Method</Text>
          <TouchableOpacity style={styles.changeBtn}>
            <Text style={{ color: "#5B5FEF" }}>Change</Text>
          </TouchableOpacity>
        </View>

        {/* SUMMARY */}
        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Checkout Summary</Text>

          <View style={styles.rowBetween}>
            <Text>Subtotal (2)</Text>
            <Text>$56</Text>
          </View>

          <View style={styles.rowBetween}>
            <Text>Delivery Fee</Text>
            <Text>$6.20</Text>
          </View>

          <View style={styles.rowBetween}>
            <Text style={{ fontWeight: "bold" }}>Payable Total</Text>
            <Text style={{ color: "#5B5FEF", fontWeight: "bold" }}>
              $62.2
            </Text>
          </View>
        </View>

        {/* BUTTON */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.btnText}>Confirm Order</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  header: {
    padding: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },

  imageBox: {
    margin: 20,
  },

  mainImage: {
    width: "100%",
    height: 200,
    borderRadius: 20,
  },

  discount: {
    position: "absolute",
    top: 15,
    left: 15,
    backgroundColor: "#5B5FEF",
    padding: 8,
    borderRadius: 20,
  },

  thumbRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: -30,
  },

  thumb: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginHorizontal: 5,
    borderWidth: 3,
    borderColor: "#fff",
  },

  info: {
    paddingHorizontal: 20,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  foodName: {
    fontSize: 22,
    fontWeight: "bold",
  },

  price: {
    fontSize: 20,
    color: "#5B5FEF",
    fontWeight: "bold",
  },

  rating: {
    marginTop: 5,
    color: "#555",
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
  },

  qtyBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 5,
    borderRadius: 5,
  },

  addressBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#D1FAE5",
    padding: 15,
    borderRadius: 15,
    marginVertical: 10,
    justifyContent: "space-between",
  },

  editBtn: {
    backgroundColor: "#5B5FEF",
    padding: 10,
    borderRadius: 10,
  },

  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },

  changeBtn: {
    borderWidth: 1,
    borderColor: "#5B5FEF",
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
  },

  summary: {
    marginTop: 10,
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 15,
  },

  summaryTitle: {
    fontWeight: "bold",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#5B5FEF",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});