import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import AppTexts from "./src/components/Texts/AppTexts";
import FlashMessage, { showMessage } from "react-native-flash-message";
import AppSaveView from "./src/components/Views/AppSaveView";
import { AppColors } from "./src/style/color";
import AppButton from "./src/components/buttons/AppButton";
import AppTextInput from "./src/components/inputs/AppTextInput";
import SignInScreen from "./src/screen/auth/SignInScreen";
import SignUpScreen from "./src/screen/auth/SignUpScreen";

import { NavigationContainer } from "@react-navigation/native";
import AuthStack from "./src/navigations/AuthStack";
import MainAppStack from "./src/navigations/MainAppStack";
import MainAppBottomTabs from "./src/navigations/MainAppButtomTab";
import { useFonts } from "expo-font";
import { Provider } from "react-redux";
import { store } from "./src/store/store";
import { I18nextProvider } from "react-i18next";

export default function App() {
  const [fontsLoaded] = useFonts({
    "Nunito-Bold": require("./src/assets/fronts/Nunito-Bold.ttf"),
    "Nunito-Medium": require("./src/assets/fronts/Nunito-Medium.ttf"),
  });

  if (!fontsLoaded) {
    return <ActivityIndicator size={"large"} />;
  }

  return (
    <>
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
<NavigationContainer>
        <FlashMessage position={"top"} />
        <MainAppStack />
      </NavigationContainer>
      </I18nextProvider>
      
      </Provider>
    </>
  );
}

const styles = StyleSheet.create({
  container: {},
});
