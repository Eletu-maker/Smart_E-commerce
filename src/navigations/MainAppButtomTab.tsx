import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screen/home/HomeScreen";
import CartScreen from "../screen/cart/CartScreen";
import ProfileScreen from "../screen/Profile/ProfileScreen";
import { AppColors } from "../style/color";
import { s, vs } from "react-native-size-matters";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

export default function MainAppBottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: AppColors.black,
        tabBarLabelStyle: {
          marginTop: vs(4),
          fontSize: s(12),
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
          title: "Home",
        }}
      />
      <Tab.Screen name="Cart" component={CartScreen}
       options={{
                tabBarIcon: ({color, size}) =>(
                    <Ionicons name="cart" size={size} color={color}/>
                ),
                title: "Cart"
            }} />
      <Tab.Screen name="Profile" component={ProfileScreen}
       options={{
                tabBarIcon: ({color, size}) =>(
                    <Ionicons name="person" size={size} color={color}/>
                ),
                title: "Profile"
            }} />
    </Tab.Navigator>
  );
}
