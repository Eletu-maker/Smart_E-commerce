import { Alert, StyleSheet, Text, View } from "react-native";
import React from "react";
import AppSaveView from "../../components/Views/AppSaveView";
import { commonStyles } from "../../style/styleSheet";
import { s, vs } from "react-native-size-matters";
import { AppColors } from "../../style/color";
import AppTextInput from "../../components/inputs/AppTextInput";
import { sharedPaddingHorizontal } from "../../style/shareAtyles";
import AppButton from "../../components/buttons/AppButton";
import { IS_Android, IS_IOS, ShippingFess, Taxes } from "../../constants/constants";
import AppTextInputController from "../../components/inputs/AppTextInputController";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { addDoc, collection, doc } from "firebase/firestore";
import { db } from "../../config/firebase";
import { showMessage } from "react-native-flash-message";
import { useNavigation } from "@react-navigation/native";
import EmptyCard from "./EmptyCard";
import { emptyCart } from "../../store/reducers/cartSlice";



const schema = yup
  .object({
    fullName: yup
      .string()
      .required("Name is required")
      .min(3, "Name must be at least 3 characters"),

    phoneNumber: yup
      .string()
      .required("Phone Number is required")
      .matches(/^[0-9]+/, "Must be alone digits")
      .min(10, "Phone number must be at least 10 digits"),

    detailedAddress: yup
      .string()
      .required("Address is required")
      .min(15, "please provide detail address at least 15 character"),
  })
  .required();

  type FormData = yup.InferType<typeof schema>
const CheckOutScreen = () => {
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema)
  });

  const navigation = useNavigation()

  const {userData} = useSelector((state: RootState) => state.userSlice)
  const dispatch = useDispatch()
  const{items} = useSelector((state: RootState)=> state.cartSlice)
const totalProductsPricesSum =items.reduce((acc, item) => acc + item.sum, 0);
const totalPrice  = totalProductsPricesSum + Taxes + ShippingFess
console.log(JSON.stringify(userData,null,3))


  const saveOrder = async (formData: FormData ) => {

    try{

      const orderBody = {
        ...formData,
        items,
        totalProductsPricesSum,
        createAt : new Date(),
        totalPrice

      }

const userOrderRef = collection(doc(db,"users",userData.uid),"orders")
 await addDoc(userOrderRef,orderBody)

const orderRef = collection(db,"orders")
await addDoc(orderRef,orderBody);
showMessage({type:"success", message:"Order Places Successfully"})
navigation.goBack()


    console.log(formData);
    dispatch(emptyCart())
    }catch(err){
      console.error("Error saving Order", err)
      showMessage({type:"danger", message: "error happen"})
    }
    
  };

  return (
    <AppSaveView>
      <View style={{ paddingHorizontal: sharedPaddingHorizontal }}>
        <View style={styles.inputContainer}>
          <AppTextInputController
            control={control}
            name={"fullName"}
            placeholder="Full Name"
          />
          <AppTextInputController
            control={control}
            name={"phoneNumber"}
            placeholder="Phone Number"
          />
          <AppTextInputController
            control={control}
            name={"detailedAddress"}
            placeholder="Detailed Address"
          />
        </View>
      </View>
      <View style={styles.bottomButtonContainer}>
        <AppButton title="Confirm" onPress={handleSubmit(saveOrder)} />
      </View>
    </AppSaveView>
  );
};

export default CheckOutScreen;

const styles = StyleSheet.create({
  inputContainer: {
    ...commonStyles.shadow,
    padding: s(8),
    borderRadius: s(8),
    backgroundColor: AppColors.white,
    marginTop: IS_IOS ? vs(15) : undefined,
    paddingTop: vs(15),
  },
  bottomButtonContainer: {
    paddingHorizontal: sharedPaddingHorizontal,
    position: "absolute",
    width: "100%",
    bottom: IS_Android ? vs(45) : 0,
    borderTopWidth: 1,
    borderColor: AppColors.lightGray,
    paddingTop: s(8),
  },
});
