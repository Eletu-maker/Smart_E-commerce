import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import OrderItem from '../../components/Order/OrderItem'
import { orderData } from '../../data/orderData'
import { sharedPaddingHorizontal } from '../../style/shareAtyles'
import { fetchUserOrders } from '../../config/dataServices'
import { getDateFromFireStoreTimeStampObject } from '../../helpers/dateTimeHelper'

const MyOrderScreen = () => {


  const  [orderList , setOrderList] = useState([])

  const getOrders = async() =>{
    const res = await fetchUserOrders()
    setOrderList(res)
  }

  useEffect(()=>{
    getOrders()
  },[])

  console.log(JSON.stringify(orderList))

  return (
    <View style={{paddingHorizontal: sharedPaddingHorizontal}}>
      <FlatList
      data={orderList}
      keyExtractor={(item)=>item.id.toString()}
      renderItem={({item})=>{
        return <OrderItem 
        date={getDateFromFireStoreTimeStampObject(item.createAt)}
        totalPrice={item.totalPrice}
        totalAmount={item.totalProductsPricesSum}
        />
      }}/>
    </View>
  )
}

export default MyOrderScreen

const styles = StyleSheet.create({})