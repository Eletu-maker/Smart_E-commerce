import { StyleSheet, Text, TextProps, TextStyle, View } from "react-native";
import React, { FC } from "react";
import {s} from "react-native-size-matters"
import { AppColors } from "../../style/color";
import { AppFonts } from "../../style/fonts";

interface AppTextProps extends TextProps{
    children: React.ReactNode;
    style ?: TextStyle | TextStyle[];
    variant?: "bold" | "medium"
}


const AppTexts : FC<AppTextProps> = ({ children, style, variant = "medium", ...rest }) => {
  return (
    <Text {...rest} style={[styles[variant], style]}  >
      {children}
    </Text>
  );
};

export default AppTexts;

const styles = StyleSheet.create({
  bold: {
    fontSize: s(18),
    color: AppColors.black,
    fontFamily: AppFonts.Bold

    
  },
  medium: {
    fontSize:s(16),
    color: AppColors.black,
    fontFamily: AppFonts.Medium
  },
});
