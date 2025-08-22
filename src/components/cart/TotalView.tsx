import { StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import { s, vs } from 'react-native-size-matters'
import AppTexts from '../Texts/AppTexts'
import { AppColors } from '../../style/color'
import { ShippingFess, Taxes } from '../../constants/constants'

interface TotalViewProps{
    ItemPrice: number, orderTotal: number
}

const TotalView : FC<TotalViewProps> = ({ItemPrice, orderTotal}) => {
  return (
    <View>
        <View style={styles.row}>
            <AppTexts style={styles.textTitle}>Item Price:</AppTexts>
            <AppTexts style={styles.textPrice}>{ItemPrice}</AppTexts>
        </View>
        <View style={styles.row}>
            <AppTexts style={styles.textTitle}>Taxes:</AppTexts>
            <AppTexts style={styles.textPrice}>{Taxes}</AppTexts>
        </View>
        <View style={styles.row}>
            <AppTexts style={styles.textTitle}>shipping Fees</AppTexts>
            <AppTexts style={styles.textPrice}>{ShippingFess}</AppTexts>
        </View>
        <View style={styles.separator}/>
         <View style={styles.row}>
            <AppTexts style={styles.textTitle}>sum:</AppTexts>
            <AppTexts style={styles.textPrice}>{orderTotal}</AppTexts>
        </View>
    </View>
  )
}

export default TotalView

const styles = StyleSheet.create({
    row:{
        flexDirection:'row',
        justifyContent: 'space-between',
        marginBottom: vs(10)
    },
    textTitle:{
        fontSize: s(16),
        flex: 1
    },
    textPrice:{
        color: AppColors.primary,
            fontSize: s(16),
    },
    separator:{
        height:1,
        width: "100%",
        backgroundColor: AppColors.white,
        marginVertical: vs(5)
    }
})