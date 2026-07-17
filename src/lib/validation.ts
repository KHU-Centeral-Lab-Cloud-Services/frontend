import { ERROR_MESSAGES } from "@/constants/ui";
import * as yup from "yup";

/** Convert Persian (۰-۹) and Arabic (٠-٩) digits to Latin (0-9). */
export function toLatinDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

/**
 * Normalise an Iranian mobile number to the +98XXXXXXXXXX form the backend
 * expects. Tolerant of the formats users actually type — +98…, 0098…, 98…,
 * 09…, 9…, with spaces/dashes and Persian/Arabic digits. Returns undefined for
 * empty input and the best-effort cleaned string when it can't confidently map.
 */
export function normalizeIranPhone(input?: string | null): string | undefined {
  if (!input) return undefined;
  let s = toLatinDigits(String(input)).replace(/[\s()\-]/g, "").trim();
  if (!s) return undefined;
  if (s.startsWith("+98")) return s;
  if (s.startsWith("0098")) return "+98" + s.slice(4);
  if (s.startsWith("98")) return "+98" + s.slice(2);
  if (s.startsWith("0")) return "+98" + s.slice(1);
  if (s.startsWith("9")) return "+98" + s;
  return s;
}

/**
 * Reusable yup transform: accept Persian (۰-۹) / Arabic (٠-٩) digits in numeric
 * fields by converting them to Latin before validation, so users can type in
 * Persian and the value still validates and is sent to the backend as Latin.
 */
const latinDigitsTransform = (value: unknown, original: unknown) =>
  typeof original === "string" ? toLatinDigits(original) : value;

// Password: the backend RegisterDto/LoginDto only declare `password: string`
// with no length or complexity rule, so we do NOT invent one on the client
// (that would reject passwords the backend actually accepts). We only require
// that a value is entered; the backend is the source of truth for the rest.
export const passwordValidator = yup
  .string()
  .required(ERROR_MESSAGES.PASSWORD_REQUIRED);

// Sign-up password — same policy as login: required only, no client-side
// strength rules (the backend enforces whatever policy it wants).
export const strongPasswordValidator = passwordValidator;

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
  .transform(latinDigitsTransform)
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
  .transform(latinDigitsTransform)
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
  .transform(latinDigitsTransform)
  .matches(/^\d{10}$/, ERROR_MESSAGES.STUDENT_ID_INVALID)
  .required(ERROR_MESSAGES.STUDENT_ID_REQUIRED);

// Optional mobile number (collected on step 2, may be left empty).
// Tolerant of the common formats (+98…, 0098…, 98…, 09…, 9…, Persian digits);
// we accept anything that normalises to a valid +98 + 10-digit number and let
// normalizeIranPhone() reshape it before it's sent to the backend.
export const optionalPhoneValidator = yup
  .string()
  .notRequired()
  .test("optional-phone", ERROR_MESSAGES.PHONE_INTL_INVALID, (v) => {
    if (!v) return true;
    const n = normalizeIranPhone(v);
    return !!n && /^\+98\d{10}$/.test(n);
  });

// Company phone (شماره تماس شرکت) — optional and, per the backend, has no
// specific format requirement, so we don't validate it beyond being optional.
export const optionalCompanyPhoneValidator = yup.string().notRequired();

// Iranian company national id (شناسه ملی) — 11 digits.
export const companyNationalIdValidator = yup
  .string()
  .transform(latinDigitsTransform)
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
