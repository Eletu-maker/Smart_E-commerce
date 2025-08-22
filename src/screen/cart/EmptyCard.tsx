import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters'
import AppTexts from '../../components/Texts/AppTexts'
import { AppFonts } from '../../style/fonts'
import { AppColors } from '../../style/color'
import AppButton from '../../components/buttons/AppButton'
import { useNavigation } from '@react-navigation/native'
import FontAwesome from '@expo/vector-icons/FontAwesome';

const EmptyCard = () => {


    const navigation = useNavigation()

  return (
    <View style={styles.container}>
        <FontAwesome name="shopping-bag" style={styles.icon} size={s(100)} color={AppColors.primary} />
      <AppTexts style={styles.title}>Your Cart Is Empty</AppTexts>
      <AppTexts style={styles.subTitle}>Browse our products and find something you like</AppTexts>

      <AppButton title='Start Shopping' style={styles.button} 
      onPress={()=>navigation.navigate("Home")}/>
    </View>
  )
}

export default EmptyCard

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent:"center",
        alignItems:"center",
        paddingHorizontal: s(20)
    },
    title:{ 
        fontSize: s(20),
        fontFamily: AppFonts.Bold,
        color: AppColors.primary,
        marginBottom: vs(20)

    },
    subTitle:{ 
        fontSize: s(16),
        fontFamily: AppFonts.Medium,
        color: AppColors.medGray,
        textAlign: 'center',
        marginBottom: vs(20)
    },
    button:{
        width: '80%'
    },
    icon:{
        marginBottom: vs(20),
        opacity: .9
    }
})