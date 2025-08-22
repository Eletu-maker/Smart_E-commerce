import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import AppSaveView from "../../components/Views/AppSaveView";
import HomeHeader from "../../components/header/HomeHeader";
import { AppFonts } from "../../style/fonts";
import ProductCard from "../../components/card/ProductCard";
import AppTexts from "../../components/Texts/AppTexts";
import { products } from "../../data/products";
import { s, vs } from "react-native-size-matters";
import { useDispatch } from "react-redux";
import { addItemToCart } from "../../store/reducers/cartSlice";
import { getProductData } from "../../config/dataServices";

const HomeScreen = () => {


  const dispatch = useDispatch()
  const [product, setProduct]= useState([])

  const fetchData = async ()=>{
    const data = await getProductData()
    console.log(data)
    setProduct(data)
  }

  useEffect(()=>{
    fetchData()
  },[])

  return (
    <AppSaveView>
      <HomeHeader />
      <FlatList
        numColumns={2}
        data={product}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            imageURL={item.imageURL}
            title={item.title}
            price={item.price}
            onAddToCardPress={() => {dispatch(addItemToCart(item))}}
          />
        )}
        columnWrapperStyle={{
          justifyContent: "space-evenly",
          marginBottom: vs(10)
        }}

        contentContainerStyle={{
          paddingHorizontal: s(10)
        }}

      />
    </AppSaveView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
