import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function OrderScreen() {
  const [qty, setQty] = useState(2);

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={22} />
        <Text style={styles.title}>Shopping Cart</Text>
        <Ionicons name="trash-outline" size={22} />
      </View>

      {/* IMAGE BANNER */}
      <View style={styles.imageBox}>
        <Image
          source={require("../assets/images/burger.png")}
          style={styles.mainImg}
        />

        {/* DISCOUNT */}
        <View style={styles.badge}>
          <Text style={{ color: "#fff", fontSize: 12 }}>10% OFF</Text>
        </View>
      </View>

      {/* 3 SMALL IMAGES */}
      <View style={styles.smallImages}>
        <Image
          source={require("../assets/images/burger.png")}
          style={styles.smallImg}
        />
        <Image
          source={require("../assets/images/pizza.png")}
          style={styles.smallImg}
        />
        <Image
          source={require("../assets/images/burger.png")}
          style={styles.smallImg}
        />
      </View>

      {/* INFO */}
      <View style={styles.info}>
        <View style={styles.rowBetween}>
          <Text style={styles.name}>BURGER</Text>
          <Text style={styles.price}>$28</Text>
        </View>

        <Text style={styles.rating}>⭐ 4.9 (3k+ Rating)</Text>

        {/* QUANTITY */}
        <View style={styles.qtyRow}>
          <TouchableOpacity
            onPress={() => setQty(qty > 1 ? qty - 1 : 1)}
            style={styles.qtyBtn}
          >
            <Text>-</Text>
          </TouchableOpacity>

          <Text style={{ marginHorizontal: 10 }}>{qty}</Text>

          <TouchableOpacity
            onPress={() => setQty(qty + 1)}
            style={styles.qtyBtn}
          >
            <Text>+</Text>
          </TouchableOpacity>
        </View>

        {/* ADDRESS */}
        <View style={styles.address}>
          <Ionicons name="location-outline" size={18} />
          <Text style={{ marginLeft: 5 }}>
            Dhaka, Bangladesh
          </Text>
        </View>

        {/* PAYMENT */}
        <View style={styles.payment}>
          <Text>Payment Method</Text>
          <TouchableOpacity>
            <Text style={{ color: "#5B5FEF" }}>Change</Text>
          </TouchableOpacity>
        </View>

        {/* SUMMARY */}
        <View style={styles.summary}>
          <View style={styles.rowBetween}>
            <Text>Subtotal</Text>
            <Text>$56</Text>
          </View>

          <View style={styles.rowBetween}>
            <Text>Delivery Fee</Text>
            <Text>$6.20</Text>
          </View>

          <View style={styles.rowBetween}>
            <Text style={{ fontWeight: "bold" }}>
              Payable Total
            </Text>
            <Text style={{ color: "#5B5FEF", fontWeight: "bold" }}>
              $62.2
            </Text>
          </View>
        </View>
      </View>

      {/* BUTTON */}
      <TouchableOpacity style={styles.button}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Confirm Order
        </Text>
      </TouchableOpacity>
    </View>
  );
}

//////////////////// STYLE ////////////////////

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    alignItems: "center",
  },

  title: {
    fontWeight: "bold",
  },

  imageBox: {
    alignItems: "center",
  },

  mainImg: {
    width: "90%",
    height: 180,
    borderRadius: 20,
  },

  badge: {
    position: "absolute",
    top: 20,
    left: 30,
    backgroundColor: "#5B5FEF",
    padding: 8,
    borderRadius: 20,
  },

  smallImages: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: -30,
  },

  smallImg: {
    width: 70,
    height: 70,
    borderRadius: 15,
    marginHorizontal: 5,
    backgroundColor: "#fff",
    elevation: 5,
  },

  info: {
    padding: 20,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
  },

  price: {
    color: "#5B5FEF",
    fontWeight: "bold",
  },

  rating: {
    marginVertical: 5,
    color: "#777",
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },

  qtyBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 5,
    borderRadius: 5,
  },

  address: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E6F4EA",
    padding: 10,
    borderRadius: 10,
    marginVertical: 10,
  },

  payment: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },

  summary: {
    marginTop: 10,
    gap: 5,
  },

  button: {
    backgroundColor: "#5B5FEF",
    padding: 15,
    margin: 20,
    borderRadius: 30,
    alignItems: "center",
  },
});