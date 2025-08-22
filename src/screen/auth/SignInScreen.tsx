import { Image, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import AppSaveView from "../../components/Views/AppSaveView";
import { sharedPaddingHorizontal } from "../../style/shareAtyles";
import { IMAGES } from "../../constants/imagesPath";
import { s, vs } from "react-native-size-matters";
import AppTextInput from "../../components/inputs/AppTextInput";
import AppTexts from "../../components/Texts/AppTexts";
import AppButton from "../../components/buttons/AppButton";
import { AppColors } from "../../style/color";
import { useNavigation } from "@react-navigation/native";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import AppTextInputController from "../../components/inputs/AppTextInputController";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase";
import { showMessage } from "react-native-flash-message";
import { useDispatch } from "react-redux";
import { setUserData } from "../../store/reducers/userSlice";

const schema = yup
  .object({
    email: yup
      .string()
      .email("please enter a valid email")
      .required("Email is required"),
    password: yup
      .string()
      .required("password is required")
      .min(6, "password must be at least 6 characters"),
  })
  .required();

type FromData = yup.InferType<typeof schema>;

const SignInScreen = () => {
  const { control, handleSubmit } = useForm<FromData>({
    resolver: yupResolver(schema),
  });
  const navigation = useNavigation();

  const dispatch = useDispatch()

  const onLoginPress = async (data: FromData) => {
    console.log(data);
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );
      navigation.navigate("MainAppBottomsTabs");
      console.log(JSON.stringify( userCredential,null,3));
      const userDataObj= {
        uid : userCredential.user.uid
      }
      dispatch(setUserData(userDataObj))
    } catch (err: any) {
      let errorMessage = "";
      console.log(err.code);
      if (err.code === "auth/invalid-credential") {
        errorMessage = "User not found";
      } else if (err.code === "auth/user-not-found") {
        errorMessage = "Wrong email or password";
      } else {
        errorMessage = "An error occurred during sign-in";
      }

      showMessage({
        type: "danger",
        message: errorMessage,
      });
    }
  };

  return (
    <AppSaveView style={styles.container}>
      <Image source={IMAGES.appLogo} style={styles.image} />
      <AppTextInputController<FromData>
        control={control}
        name="email"
        placeholder="Email"
        keyboardType="email-address"
      />
      <AppTextInputController<FromData>
        control={control}
        name="password"
        placeholder="Password"
        secureTextEntry={true}
      />
      <AppTexts style={styles.appName}>Smart E-commerce</AppTexts>
      <AppButton title="Login" onPress={handleSubmit(onLoginPress)} />
      <AppButton
        title="Sign up"
        style={styles.registerButton}
        textColor={AppColors.primary}
        onPress={() => navigation.navigate("SignUp")}
      />
    </AppSaveView>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingHorizontal: sharedPaddingHorizontal,
  },
  image: {
    height: s(150),
    width: s(150),
    marginBottom: vs(30),
  },
  appName: {
    fontSize: s(16),
    marginBottom: vs(16),
  },
  registerButton: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    marginTop: vs(16),
    borderColor: AppColors.primary,
  },
});
