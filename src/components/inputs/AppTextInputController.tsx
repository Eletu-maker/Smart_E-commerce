import { StyleSheet } from "react-native";
import React from "react";
import { Controller, Path } from "react-hook-form";
import AppTextInput from "./AppTextInput";
import { AppColors } from "../../style/color";
import AppTexts from "../Texts/AppTexts";
import { s, vs } from "react-native-size-matters";

import { Control, FieldValues, RegisterOptions } from "react-hook-form";

 interface AppTextInputControllerProps<T extends FieldValues = FieldValues> {
  control: Control<T>; 
  name: Path<T>; 
  rules?: Object;
  placeholder:string, 
  secureTextEntry?: boolean;
  keyboardType?:
    | "default"
    | "email-address"
    | "numeric"
    
}


const AppTextInputController =<T extends FieldValues> ({
  control,
  name,
  rules,
  placeholder,
  secureTextEntry,
  keyboardType,
}: AppTextInputControllerProps<T>) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <>
          <AppTextInput
            value={value}
            onChangeText={onChange}
            placeholder={placeholder}
            keyboardType={keyboardType}
            secureTextEntry={secureTextEntry}
            style={error && styles.errorInput}
          />
          {error && (
            <AppTexts style={styles.textError}>{error.message}</AppTexts>
          )}
        </>
      )}
    />
  );
};

export default AppTextInputController;

const styles = StyleSheet.create({
  errorInput: {
    borderColor: AppColors.red,
  },
  textError: {
    color: AppColors.red,
    fontSize: s(12),
    textAlign: "center",
    marginBottom: vs(10),
    marginTop: vs(-5),
  },
});
