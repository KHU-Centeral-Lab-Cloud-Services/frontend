// Login is by National ID + password (email is not used to log in).
export interface PasswordSignInRequest {
  nationalId: string;
  password: string;
}

/**
 * Sign-up payload (no OTP). Which fields are present depends on customerType —
 * see SIGNUP_FIELDS_BY_TYPE on the sign-up page. This is the intended contract;
 * exact field names to be reconciled with the API docs (due Wed/Thu).
 */
export interface SignUpRequest {
  customerType: string;
  // Step 1 — identifiers
  nationalId?: string; // faculty / student / natural person
  email: string; // primary contact (email only at step 1)
  facultyId?: string; // faculty
  studentId?: string; // student
  companyNationalId?: string; // legal entity (شناسه ملی شرکت)
  companyName?: string; // legal entity
  representativeNationalId?: string; // legal entity — human representative
  // Step 2 — account
  firstName: string;
  lastName: string;
  password: string;
  phoneNumber?: string; // optional mobile, collected on step 2
}

export interface SignInResponse {
  token: string;
}
