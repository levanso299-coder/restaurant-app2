import { Feather, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useContext, useState } from "react";
import {
  Image,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function ProfileScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const { logout } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <LinearGradient colors={["#FDE68A", "#E9D5FF"]} style={styles.header}>
        <View style={styles.headerRow}>
          <Ionicons name="arrow-back" size={22} />
          <Text style={styles.title}>Profile</Text>
          <View style={{ width: 22 }} />
        </View>
      </LinearGradient>

      {/* AVATAR */}
      <View style={styles.avatarBox}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150" }}
          style={styles.avatar}
        />

        <TouchableOpacity style={styles.editBtn}>
          <Feather name="edit" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* INFO */}
      <Text style={styles.name}>Rakibul Hasan</Text>
      <Text style={styles.email}>rakibbrand@gmail.com</Text>

      {/* MENU */}
      <View style={styles.menu}>
        {menuItem("home-outline", "Home")}
        {menuItem("card-outline", "My Card")}
        {menuSwitch("moon-outline", "Dark Mode", darkMode, setDarkMode)}
        {menuItem("location-outline", "Track Your Order")}
        {menuItem("settings-outline", "Settings")}
        {menuItem("help-circle-outline", "Help Center")}
      </View>

      {/* LOGOUT */}
      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={styles.logoutText}>Log Out</Text>
        <Ionicons name="log-out-outline" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

//////////////////// COMPONENT ////////////////////

const menuItem = (icon, title) => (
  <TouchableOpacity style={styles.menuItem} key={title}>
    <View style={styles.menuLeft}>
      <Ionicons name={icon} size={20} />
      <Text style={styles.menuText}>{title}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color="#999" />
  </TouchableOpacity>
);

const menuSwitch = (icon, title, value, setValue) => (
  <View style={styles.menuItem} key={title}>
    <View style={styles.menuLeft}>
      <Ionicons name={icon} size={20} />
      <Text style={styles.menuText}>{title}</Text>
    </View>
    <Switch value={value} onValueChange={setValue} />
  </View>
);

//////////////////// STYLE ////////////////////

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
  },

  header: {
    width: "100%",
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
  },

  avatarBox: {
    marginTop: -40,
    alignItems: "center",
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: "#fff",
  },

  editBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#5B5FEF",
    padding: 8,
    borderRadius: 20,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },

  email: {
    color: "#777",
    marginBottom: 20,
  },

  menu: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 10,
  },

  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 15,
    alignItems: "center",
    borderBottomWidth: 0.5,
    borderColor: "#eee",
  },

  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  menuText: {
    marginLeft: 10,
    fontSize: 14,
  },

  logout: {
    marginTop: 20,
    backgroundColor: "#5B5FEF",
    flexDirection: "row",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    width: "80%",
  },

  logoutText: {
    color: "#fff",
    marginRight: 10,
    fontWeight: "bold",
  },
});