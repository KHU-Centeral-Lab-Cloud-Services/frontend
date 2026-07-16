import { AUTH_CONFIG } from "@/constants/config";
import { ERROR_MESSAGES } from "@/constants/ui";
import * as yup from "yup";

export const passwordValidator = yup
  .string()
  .min(AUTH_CONFIG.PASSWORD.MIN_LENGTH, ERROR_MESSAGES.PASSWORD_MIN_LENGTH)
  .required(ERROR_MESSAGES.PASSWORD_REQUIRED);

export const passwordRepeatValidator = yup
  .string()
  .oneOf([yup.ref("password")], ERROR_MESSAGES.PASSWORD_REPEAT_INVALID)
  .when("$isClient", {
    is: true, // Only validate passwordRepeat on the client-side
    then: (schema) => schema.required(ERROR_MESSAGES.PASSWORD_REPEAT_INVALID),
    otherwise: (schema) => schema.notRequired(),
  });

export const emailValidator = yup
  .string()
  .email(ERROR_MESSAGES.EMAIL_INVALID)
  .required(ERROR_MESSAGES.EMAIL_REQUIRED);

export const otpValidator = yup
  .string()
  .max(AUTH_CONFIG.OTP.LENGTH)
  .min(AUTH_CONFIG.OTP.LENGTH)
  .length(AUTH_CONFIG.OTP.LENGTH)
  .required();

export const captchaValidator = yup
  .string()
  .required(ERROR_MESSAGES.CAPTCHA_REQUIRED);

export const firstNameValidator = yup
  .string()
  .min(3, ERROR_MESSAGES.FIRST_NAME_SHORT)
  .required(ERROR_MESSAGES.FIRST_NAME_SHORT);

export const lastNameValidator = yup
  .string()
  .min(3, ERROR_MESSAGES.LAST_NAME_SHORT)
  .required(ERROR_MESSAGES.LAST_NAME_SHORT);

export const phoneNumberValidator = yup
  .string()
  .matches(/^09\d{9}$/, ERROR_MESSAGES.PHONE_NUMBER_INVALID)
  .required(ERROR_MESSAGES.PHONE_NUMBER_REQUIRED);

// Validation for Iranian National ID
export const nationalIdValidator = yup
  .string()
  .length(10, ERROR_MESSAGES.NATIONAL_ID_INVALID)
  .matches(/^\d{10}$/, ERROR_MESSAGES.NATIONAL_ID_INVALID)
  .test("is-valid-id", ERROR_MESSAGES.NATIONAL_ID_INVALID, (value) => {
    if (!value) return false;

    const check = parseInt(value[9]);
    const sum = value
      .split("")
      .slice(0, 9)
      .reduce((acc, digit, idx) => acc + parseInt(digit) * (10 - idx), 0);

    const remainder = sum % 11;
    return (
      (remainder < 2 && check === remainder) ||
      (remainder >= 2 && check === 11 - remainder)
    );
  })
  .required(ERROR_MESSAGES.NATIONAL_ID_REQUIRED);

export const uniIdValidation = yup
  .string()
  .min(9, ERROR_MESSAGES.UNI_ID_INVALID)
  .required(ERROR_MESSAGES.UNI_ID_REQUIRED);

export const labNameValidator = yup
  .string()
  .required(ERROR_MESSAGES.FIELD_CANT_BE_EMPTY);

export const labAbbreviationValidator = yup
  .string()
  .transform((value) => value?.toUpperCase())
  .matches(/^[A-Z]{2}$/, ERROR_MESSAGES.LAB_ABBREVIATION_INVALID)
  .required(ERROR_MESSAGES.FIELD_CANT_BE_EMPTY);

export const serviceNameValidator = yup.string().required("نام خدمت الزامی است");
export const serviceLabValidator = yup.string().required("آزمایشگاه الزامی است");
export const baseCostValidator = yup
  .string()
  .required("هزینه پایه الزامی است")
  .matches(/^\d+$/, "هزینه پایه باید فقط شامل عدد باشد");
export const deviceCodeValidator = yup
  .string()
  .required("کد انحصاری الزامی است")
  .matches(
    /^[A-Z]{3}$/,
    "کد انحصاری باید شامل ۳ حرف بزرگ انگلیسی باشد"
  );
  