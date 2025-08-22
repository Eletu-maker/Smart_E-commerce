import { Alert, Image, StyleSheet, Text, View } from "react-native";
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
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import AppTextInputController from "../../components/inputs/AppTextInputController";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase";
import { showMessage } from "react-native-flash-message";
import { useDispatch } from "react-redux";
import { setUserData } from "../../store/reducers/userSlice";

const schema = yup
  .object({
    userName: yup
      .string()
      .required("user name is required")
      .min(3, "user name must be more than 3 characters"),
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

const SignUpScreen = () => {
  const { control, handleSubmit } = useForm<FromData>({
    resolver: yupResolver(schema),
  });
  const navigation = useNavigation();

  const dispatch = useDispatch()

  const onSignUpPress = async (data: FromData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      Alert.alert("User Created");
      navigation.navigate("MainAppBottomsTabs");
      dispatch(setUserData(userCredential.user))
      
    } catch (err: any) {
      let errorMessage = "";
      console.log(err.code);
      if (err.code === "auth/email-already-in-use") {
        errorMessage = "This email is already in use.";
      } else if (err.code === "auth/invalid-email") {
        errorMessage = "This email is invalid";
      } else if (err.code === "auth/weak-password") {
        errorMessage = "This password is too weak";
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
      <AppTextInputController
        control={control}
        name="userName"
        placeholder="username"
      />
      <AppTextInputController
        control={control}
        name="email"
        placeholder="Email"
      />
      <AppTextInputController
        control={control}
        name="password"
        placeholder="Password"
        secureTextEntry={true}
      />
      <AppTexts style={styles.appName}>Smart E-commerce</AppTexts>
      <AppButton
        title="create New Account"
        onPress={handleSubmit(onSignUpPress)}
      />
      <AppButton
        title="Go to sign In"
        style={styles.signInButton}
        textColor={AppColors.primary}
        onPress={() => navigation.navigate("SignIn")}
      />
    </AppSaveView>
  );
};

export default SignUpScreen;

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
  signInButton: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    marginTop: vs(16),
    borderColor: AppColors.primary,
  },
});
