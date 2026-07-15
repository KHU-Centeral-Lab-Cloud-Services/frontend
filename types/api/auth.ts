// Login — matches the API LoginDto.
// NOTE: the spec marks `email` as REQUIRED for login, which conflicts with the
// design/brief (login by National ID + password only). We send nationalId +
// password; `email` is kept optional here pending backend confirmation.
export interface PasswordSignInRequest {
  nationalId: string;
  email?: string;
  password?: string;
}

/**
 * Sign-up payload — matches the API RegisterDto exactly.
 * The API models each customer type with prefixed fields:
 *  - faculty  -> professor* (professorId / professorFirstName / professorLastName)
 *  - student  -> student*   (studentId / studentFirstName / studentLastName)
 *  - legal    -> legalExternal* (id / name / phoneNumber / personName)
 *  - individual (real, external) -> realExternal* (firstName / lastName / phoneNumber / email / nationalId)
 * `customerType` (and optional `externalCustomerType`) are strings whose exact
 * values are not enumerated in the spec — see API_CUSTOMER_TYPE on the sign-up page.
 */
export interface SignUpRequest {
  customerType: string;
  externalCustomerType?: string;
  email: string;
  password: string;
  nationalId: string;
  // student
  studentId?: string;
  studentFirstName?: string;
  studentLastName?: string;
  // faculty (professor)
  professorId?: string;
  professorFirstName?: string;
  professorLastName?: string;
  // legal entity
  legalExternalId?: string;
  legalExternalName?: string;
  legalExternalPhoneNumber?: string;
  legalExternalPersonName?: string;
  // real / individual (external)
  realExternalFirstName?: string;
  realExternalLastName?: string;
  realExternalPhoneNumber?: string;
  realExternalEmail?: string;
  realExternalNationalId?: string;
}

export interface SignInResponse {
  token: string;
}
