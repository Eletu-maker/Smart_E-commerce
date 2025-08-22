import { StyleSheet, Text, View } from "react-native";
import React from "react";
import HomeHeader from "../../components/header/HomeHeader";
import AppSaveView from "../../components/Views/AppSaveView";
import ProfileSectionButton from "../../components/buttons/ProfileSectionButton";
import { sharedPaddingHorizontal } from "../../style/shareAtyles";
import AppTexts from "../../components/Texts/AppTexts";
import { s, vs } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";
import { SheetManager } from "react-native-actions-sheet";
import LanguageBottomSheet from "../../components/language/LanguageBottomSheet";

const ProfileScreen = () => {

  const navigation = useNavigation()
  return (
    <AppSaveView>
      <HomeHeader />
      <AppTexts variant="Bold" style={{ fontSize: s(18), marginTop: vs(10) }}>
        {" "}
        Hello Magic
      </AppTexts>
      <View style={{ paddingHorizontal: sharedPaddingHorizontal }}>
        <ProfileSectionButton title={"MY Order"} onPress={()=>navigation.navigate("Order")}/>
        <ProfileSectionButton title={"Language"} onPress={()=> SheetManager.show("LANG_SHEET")}/>
        <ProfileSectionButton title={"LogOut"} />
      </View>

      <LanguageBottomSheet />
    </AppSaveView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({});
