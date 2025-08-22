import { StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import { AppColors } from "../../style/color";
import { sharedPaddingHorizontal } from "../../style/shareAtyles";
import AppTexts from "../Texts/AppTexts";
import { s, vs } from "react-native-size-matters";
import { AppFonts } from "../../style/fonts";

interface OrderItemProps {
  totalPrice: string | number;
  totalAmount: string | number;
  date: string | number;
}

const OrderItem: FC<OrderItemProps> = ({ totalPrice, totalAmount, date }) => {
  return (
    <View style={styles.container}>
      <View style={{ borderBottomWidth: 1 }}>
        <AppTexts style={styles.Title}>ORDER DETAILS:</AppTexts>
      </View>
      <View style={styles.detailContainer}>
        <AppTexts style={styles.details}>Total Price:${totalPrice}</AppTexts>
        <AppTexts style={styles.detailNumber}>{totalAmount}</AppTexts>
      </View>
      <View style={styles.detailContainer}>
        <AppTexts style={styles.details}>Date: </AppTexts>
        <AppTexts style={styles.detailNumber}>{date}</AppTexts>
      </View>
    </View>
  );
};

export default OrderItem;

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.white,
    paddingHorizontal: sharedPaddingHorizontal,
    paddingBottom: vs(20),
    borderRadius: s(10),
    marginTop: vs(5),
    elevation: 5,
  },
  Title: {
    fontSize: s(16),
    color: AppColors.primary,
    fontFamily: AppFonts.Bold,
    marginVertical: vs(5),
  },
  details: {
    fontSize: s(14),
    color: AppColors.primary,
    fontFamily: AppFonts.Medium,
  },
  detailNumber: {
    fontSize: s(14),
    color: AppColors.red,
    fontFamily: AppFonts.Medium,
  },
  detailContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: vs(5),
  },
});
