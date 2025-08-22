import { StyleSheet, Text, TextStyle, TouchableOpacity, TouchableOpacityProps, View, ViewStyle } from "react-native";
import React, { FC } from "react";
import { s, vs } from "react-native-size-matters";
import AppTexts from "../Texts/AppTexts";
import { AppColors } from "../../style/color";

interface AppButtonProps {
    title: string;
    onPress: () => void;
    backgroundColor?:string;
    textColor?: string;
    style: ViewStyle | ViewStyle[];
    styleTitle?: TextStyle | TextStyle[];
    
    disabled?: boolean
}


const AppButton: FC<AppButtonProps> = ({
  onPress,
  title,
  backgroundColor = AppColors.primary,
  textColor = AppColors.white,
  style,
  styleTitle,
  disabled = false
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.button, { backgroundColor: disabled? AppColors.disabledGray: backgroundColor },style]}
      disabled = {disabled}
    >
      <AppTexts
        style={[styles.textTitle, { color: textColor },styleTitle]}
        variant="medium"
      >
        {title}
      </AppTexts>
    </TouchableOpacity>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: vs(40),
    justifyContent: "center",
    alignItems: "center",
    borderRadius: s(25),
    alignSelf: "center",
  },
  textTitle: {
    fontSize: s(16),
  },
});
