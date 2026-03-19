import { Image, StyleSheet, Text, View } from "react-native";

export default function FoodCard({ item }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.img} />
      <Text style={styles.name}>{item.name}</Text>
      <Text>${item.price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 140,
    marginRight: 15,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 15,
  },
  img: {
    width: "100%",
    height: 100,
    borderRadius: 10,
  },
  name: {
    fontWeight: "bold",
    marginTop: 5,
  },
});