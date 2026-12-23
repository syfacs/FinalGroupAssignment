// Request body for POST /api/MemberLogin/RegisterMember (matches Swagger RegisterMemberParam)
export interface RegisterMemberRequest {
  Name: string;
  Email: string;
  PhoneNumber: string;
  Password: string;
  Birthday: string;
  ReferralBy: string;
  EmailSubcribe: string; // Note: Swagger spells this without 's'
  Image: string;
  ImageByte: string;
}

// Form fields collected on the Register page before sending to the API
export interface RegisterFormInput {
  name: string;
  email: string;
  phoneNumber: string;
  birthday: string;
  password: string;
}

// Request body for POST /api/MemberLogin/CheckEmailPassword
export interface EmailLoginRequest {
  Email: string;
  Password: string;
}

// Response shape from POST /api/MemberDetails/GetMemberDetails
export interface MemberDetails {
  UserId?: string;
  Name?: string;
  Email?: string;
  PhoneNumber?: string;
  BirthDate?: string;
  Tier?: string;
  Point?: number | null;
  AccountStatus?: string;
  Status?: string;
}

// Clean logged-in customer object, always loaded from the API
export interface CustomerSession {
  phoneNumber: string;
  name: string;
  email: string;
  birthDate: string;
  tier: string;
  point: number;
}
