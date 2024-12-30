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

export const emailValidator = yup.string().email().required();

export const otpValidator = yup
  .string()
  .max(AUTH_CONFIG.OTP.LENGTH)
  .min(AUTH_CONFIG.OTP.LENGTH)
  .length(AUTH_CONFIG.OTP.LENGTH)
  .required();
