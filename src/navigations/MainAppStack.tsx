import { createStackNavigator } from "@react-navigation/stack";
import AuthStack from "./AuthStack";
import MainAppBottomTabs from "./MainAppButtomTab";
import CheckOutScreen from "../screen/cart/CheckOutScreen";
import MyOrderScreen from "../screen/Profile/MyOrderScreen";


const Stack = createStackNavigator()

export default function MainAppStack() {
    return (
        <Stack.Navigator screenOptions={{
            headerShown: false
        }}>
            <Stack.Screen name="AuthStack" component={AuthStack} />
            <Stack.Screen name="MainAppBottomsTabs" component={MainAppBottomTabs} />
            <Stack.Screen name="CheckOut" options={{headerShown:true}} component={CheckOutScreen}/>
            <Stack.Screen name="Order" options={{headerShown:true, title:"My Order"}} component={MyOrderScreen}/>
        </Stack.Navigator>
    )
}