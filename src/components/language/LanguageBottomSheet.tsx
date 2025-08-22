import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ActionSheet from 'react-native-actions-sheet'
import AppTexts from '../Texts/AppTexts'
import AppButton from '../buttons/AppButton'
import { s, vs } from 'react-native-size-matters'
import RadioWithTitle from './RadioWithTitle'

const LanguageBottomSheet = () => {
  return (
    <ActionSheet id='LANG_SHEET'>
      <View style={styles.container}>
      <AppTexts style={{marginBottom: vs(20), textAlign:"center"}}>Change Language</AppTexts>
<RadioWithTitle title="English" selected={true}/>
<RadioWithTitle title="French" selected={false}/>

      <AppButton title='Confirm' onPress={()=>{}}/>
      </View>
    </ActionSheet>
  )
}

export default LanguageBottomSheet

const styles = StyleSheet.create({
  container:{
    padding: s(16)
  }
})