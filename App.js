import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { useContext } from "react";

import { AuthContext, AuthProvider } from "./context/AuthContext";

import HomeScreen from "./screens/HomeScreen";
import InboxScreen from "./screens/InboxScreen";
import LoginScreen from "./screens/LoginScreen";
import OrderScreen from "./screens/OrderScreen";
import ProfileScreen from "./screens/ProfileScreen";

const Tab = createBottomTabNavigator();

//////////////////// TAB APP ////////////////////

function MainApp() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarIcon: ({ focused, color }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Order") {
            iconName = focused ? "bag" : "bag-outline";
          } else if (route.name === "Inbox") {
            iconName = focused
              ? "chatbubble"
              : "chatbubble-outline";
          } else if (route.name === "Profile") {
            iconName = focused
              ? "person"
              : "person-outline";
          }

          return (
            <Ionicons name={iconName} size={22} color={color} />
          );
        },

        tabBarActiveTintColor: "#5B5FEF",
        tabBarInactiveTintColor: "gray",

        tabBarStyle: {
          height: 65,
          paddingBottom: 5,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Order" component={OrderScreen} />
      <Tab.Screen name="Inbox" component={InboxScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

//////////////////// CHECK LOGIN ////////////////////

function AppContent() {
  const { user } = useContext(AuthContext);

  return (
    <NavigationContainer>
      {user ? <MainApp /> : <LoginScreen />}
    </NavigationContainer>
  );
}

//////////////////// MAIN ////////////////////

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}