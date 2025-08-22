import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { s, vs } from "react-native-size-matters";
import { AppColors } from "../../style/color";
import AppTexts from "../Texts/AppTexts";
import { AppFonts } from "../../style/fonts";
import { Ionicons } from "@expo/vector-icons";
import { commonStyles } from "../../style/styleSheet";

interface ProductCardProps {
  imageURL: string,
  title: string,
  price: number,
  onAddToCardPress: () => void,
}


const ProductCard : FC<ProductCardProps> = ({imageURL,title,price,onAddToCardPress}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addToCardButton} onPress={onAddToCardPress}>
        <Ionicons name="cart" size={s(15)} color={AppColors.white} />
      </TouchableOpacity>

      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source={{
            uri:imageURL,
          }}
        />
      </View>
      <View style={styles.detailsContainer}>
        <AppTexts style={styles.titleTexts}>{title}</AppTexts>
        <AppTexts style={styles.priceTexts}>${price}</AppTexts>
      </View>
    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  container: {
    width: s(160),
    height: s(190),
    backgroundColor: AppColors.white,
    borderRadius: s(10),
    ...commonStyles.shadow,
  },
  imageContainer: {
    overflow: "hidden",
    borderTopLeftRadius: s(10),
    borderTopRightRadius: s(10),
    height: vs(130),
    width: "100%",
  },
  image: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
  },
  detailsContainer: {
    flex: 1,
    paddingTop: 0,
    paddingBottom: vs(15),
    paddingHorizontal: s(10),
  },
  titleTexts: {
    fontSize: s(14),
    fontFamily: AppFonts.Medium,
    color: AppColors.primary,
  },
  priceTexts: {
    fontSize: s(14),
    fontFamily: AppFonts.Bold,
    color: AppColors.primary,
    marginTop: vs(7),
  },
  addToCardButton: {
    height: s(28),
    width: s(28),
    position: "absolute",
    left: 5,
    top: 5,
    borderRadius: s(14),
    backgroundColor: AppColors.primary,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
});
