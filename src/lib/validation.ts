import { AUTH_CONFIG } from "@/constants/config";
import { ERROR_MESSAGES } from "@/constants/ui";
import * as yup from "yup";

export const passwordValidator = yup
  .string()
  .min(AUTH_CONFIG.PASSWORD.MIN_LENGTH, ERROR_MESSAGES.PASSWORD_MIN_LENGTH)
  .required(ERROR_MESSAGES.PASSWORD_REQUIRED);

// Sign-up password: mirrors the backend's IsStrongPassword rule
// (upper, lower, number, symbol) so we don't pass validation locally then 400.
export const strongPasswordValidator = yup
  .string()
  .min(AUTH_CONFIG.PASSWORD.MIN_LENGTH, ERROR_MESSAGES.PASSWORD_MIN_LENGTH)
  .matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
    ERROR_MESSAGES.PASSWORD_WEAK
  )
  .required(ERROR_MESSAGES.PASSWORD_REQUIRED);

// Whole "نام و نام خانوادگی" field (design collects name as one input).
export const fullNameValidator = yup
  .string()
  .trim()
  .min(3, ERROR_MESSAGES.FULL_NAME_SHORT)
  .required(ERROR_MESSAGES.FULL_NAME_SHORT);

export const customerTypeValidator = yup
  .string()
  .oneOf(
    ["faculty", "student", "individual", "legal"],
    ERROR_MESSAGES.CUSTOMER_TYPE_REQUIRED
  )
  .required(ERROR_MESSAGES.CUSTOMER_TYPE_REQUIRED);

// شناسه هیات علمی / شماره دانشجویی — only required for خوارزمی faculty/students.
// (Kept as a standalone required validator; the sign-up page mounts this field
// conditionally, so it only participates in the schema when relevant.)
export const facultyOrStudentIdValidator = yup
  .string()
  .min(4, ERROR_MESSAGES.UNI_ID_INVALID)
  .required(ERROR_MESSAGES.UNI_ID_REQUIRED);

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

// --- Sign-up (National-ID based flow) ---

// Student id — exactly 10 digits.
export const studentIdValidator = yup
  .string()
  .matches(/^\d{10}$/, ERROR_MESSAGES.STUDENT_ID_INVALID)
  .required(ERROR_MESSAGES.STUDENT_ID_REQUIRED);

// Optional mobile number (collected on step 2, may be left empty).
// Must start with +98 and be 13 characters total (+98 followed by 10 digits).
export const optionalPhoneValidator = yup
  .string()
  .notRequired()
  .test(
    "optional-phone",
    ERROR_MESSAGES.PHONE_INTL_INVALID,
    (v) => !v || /^\+98\d{10}$/.test(v)
  );

// Iranian company national id (شناسه ملی) — 11 digits.
export const companyNationalIdValidator = yup
  .string()
  .matches(/^\d{11}$/, ERROR_MESSAGES.COMPANY_NATIONAL_ID_INVALID)
  .required(ERROR_MESSAGES.COMPANY_NATIONAL_ID_REQUIRED);

export const companyNameValidator = yup
  .string()
  .trim()
  .min(2, ERROR_MESSAGES.COMPANY_NAME_REQUIRED)
  .required(ERROR_MESSAGES.COMPANY_NAME_REQUIRED);

// --- Lab management (from master) ---
export const labNameValidator = yup
  .string()
  .required(ERROR_MESSAGES.FIELD_CANT_BE_EMPTY);

export const labAbbreviationValidator = yup
  .string()
  .transform((value) => value?.toUpperCase())
  .matches(/^[A-Z]{2}$/, ERROR_MESSAGES.LAB_ABBREVIATION_INVALID)
  .required(ERROR_MESSAGES.FIELD_CANT_BE_EMPTY);
