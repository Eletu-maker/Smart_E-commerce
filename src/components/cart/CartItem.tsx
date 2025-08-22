import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import { AppColors } from "../../style/color";
import { s, vs } from "react-native-size-matters";
import AppTexts from "../Texts/AppTexts";
import { AppFonts } from "../../style/fonts";
import { AntDesign, FontAwesome } from "@expo/vector-icons";

interface CartItemPros{
     title: string,
    price: number | string,
    imageURL: string,
    qty :number,
    onDeletePress :()=> void,
    onIncreasePress  :()=> void,
    onDecreasePress  :()=> void
}

const CartItem: FC<CartItemPros> = ({
    title,
    price,
    imageURL,
    qty,
    onDeletePress,
    onIncreasePress,
    onDecreasePress
}) => {
  return (
    <View style={styles.container}>
      {/* image */}
      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source={{
            uri: imageURL,
          }}
        />
      </View>
      {/* detail */}
      <View style={styles.detailContainer}>
        <AppTexts style={styles.textTitle}>{title}</AppTexts>
        <AppTexts style={styles.price}>{price}</AppTexts>
        <View style={styles.qtyContainer}>
          <Pressable style={styles.iconButton} onPress={onIncreasePress}>
            <FontAwesome name="plus" size={s(10)} color={AppColors.primary} />
          </Pressable>
          <AppTexts style={styles.textQty}>{qty}</AppTexts>
          <Pressable style={styles.iconButton} onPress={onDecreasePress}>
            <FontAwesome name="minus" size={s(10)} color={AppColors.primary} />
          </Pressable>
        </View>
      </View>
      {/* delete */}
      <View style={styles.deleteContainer}>
        <Pressable style={styles.deleteButton} onPress={onDeletePress}>
          <AntDesign name="delete" size={s(14)} color={AppColors.red} />
          <AppTexts style={styles.delete}>Delete</AppTexts>
        </Pressable>
      </View>
    </View>
  );
};

export default CartItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
    borderBottomWidth: 1,
    paddingBottom: vs(4),
    borderColor: AppColors.blueGray,
  },
  imageContainer: {
    flex: 1.5,

    justifyContent: "center",
    alignItems: "center",
  },
  detailContainer: {
    flex: 3.5,
  },
  deleteContainer: {
    flex: 1,
    justifyContent: "flex-end",
    paddingEnd: s(12),
  },
  image: {
    height: s(80),
    width: s(80),
    borderRadius: s(5),
    resizeMode: "contain",
  },
  textTitle: {
    fontSize: s(14),
    color: AppColors.primary,
    fontFamily: AppFonts.Medium,
    marginTop: vs(5),
  },
  price: {
    fontSize: s(16),
    color: AppColors.primary,
    fontFamily: AppFonts.Bold,
    marginTop: vs(5),
  },
  delete: {
    marginLeft: 7,
    fontFamily: AppFonts.Medium,
    color: AppColors.medGray,
    fontSize: s(12),
    marginTop: 3,
  },
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyContainer: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: s(5),
    borderRadius: s(30),
    borderWidth: s(1),
    borderColor: AppColors.blueGray,
    width: s(80),
    paddingVertical: vs(5),
  },
  iconButton: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: AppColors.lightGray,
    padding: s(5),
    height: s(20),
    width: s(20),
    borderRadius: s(10),
  },
  textQty: {
    flex: 1,
    textAlign: "center",
    color: AppColors.primary,
  },
});
