import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CustomerSession,
  EmailLoginRequest,
  RegisterFormInput,
  RegisterMemberRequest,
} from '../models/member.model';
import { cleanPhoneNumber, isEmail } from '../utils/login-id';
import { getTierName } from '../utils/tiers';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Only the phone number is kept on the device, so the app remembers who is logged in.
  // Name, points and tier always come from the API and only live in memory.
  private readonly phoneStorageKey = 'loyalman_customer_phone';
  private member: CustomerSession | null = null;

  // Injects HttpClient (JwtInterceptor automatically attaches the Bearer token)
  constructor(private http: HttpClient) {
    localStorage.removeItem('loyalman_customer_session'); // Older versions saved the whole profile here
  }

  // Registers a new customer via POST /api/MemberLogin/RegisterMember
  async register(input: RegisterFormInput): Promise<any> {
    const url = `${environment.apiBaseUrl}/api/MemberLogin/RegisterMember`;
    const body: RegisterMemberRequest = {
      Name: input.name.trim(),
      Email: input.email.trim(),
      PhoneNumber: input.phoneNumber.trim(),
      Password: input.password,
      Birthday: input.birthday,
      ReferralBy: '',
      EmailSubcribe: '',
      Image: '',
      ImageByte: '',
    };

    return await firstValueFrom(this.http.post<any>(url, body));
  }

  // Logs in a customer with their email or phone number, and remembers their phone number
  async login(emailOrPhone: string, password: string): Promise<CustomerSession> {
    // The API only checks a password against an email, so a phone number is looked up first
    let email = emailOrPhone.trim();
    let expectedPhone = '';
    if (!isEmail(email)) {
      const found = await this.findMemberByPhone(cleanPhoneNumber(email));
      email = found.email;
      expectedPhone = found.phoneNumber;
    }

    const url = `${environment.apiBaseUrl}/api/MemberLogin/CheckEmailPassword`;
    const body: EmailLoginRequest = {
      Email: email,
      Password: password,
    };

    const response = await firstValueFrom(this.http.post<any>(url, body));
    const session = this.parseMemberResponse(response, email);

    // Two accounts can share one email, so make sure this is the phone number that was typed
    const isOtherMember = expectedPhone !== '' && session?.phoneNumber !== expectedPhone;
    if (!session || isOtherMember) {
      throw new Error('Invalid login details');
    }

    localStorage.setItem(this.phoneStorageKey, session.phoneNumber);
    return session;
  }

  // Finds the member who owns a phone number, so we know which email to log in with
  private async findMemberByPhone(phoneNumber: string): Promise<CustomerSession> {
    const url = `${environment.apiBaseUrl}/api/ManageMember/FindMemberByPhone`;
    const response = await firstValueFrom(this.http.post<any>(url, { PhoneNumber: phoneNumber }));
    const member = this.parseMemberResponse(response, '');

    if (!member || !member.email) {
      throw new Error('Invalid login details');
    }
    return member;
  }

  // Gets the latest customer name, tier & points from the API
  async fetchMemberDetails(phoneNumber: string): Promise<CustomerSession> {
    const url = `${environment.apiBaseUrl}/api/MemberDetails/GetMemberDetails`;
    const response = await firstValueFrom(
      this.http.post<any>(url, { PhoneNumber: phoneNumber })
    );

    const updated = this.parseMemberResponse(response, '');

    if (!updated) {
      throw new Error('Could not load member details');
    }

    this.member = updated;
    return updated;
  }

  // Returns the last details loaded from the API, or null if nothing was loaded yet
  getMember(): CustomerSession | null {
    return this.member;
  }

  // Returns the phone number of the logged-in customer, or '' if logged out
  getPhoneNumber(): string {
    return localStorage.getItem(this.phoneStorageKey) || '';
  }

  // Returns true if a customer is logged in on this device
  isLoggedIn(): boolean {
    return this.getPhoneNumber() !== '';
  }

  // Forgets the customer on log out
  logout(): void {
    this.member = null;
    localStorage.removeItem(this.phoneStorageKey);
  }

  // Converts the API member response into a clean CustomerSession object
  private parseMemberResponse(response: any, fallbackEmail: string): CustomerSession | null {
    if (!response || typeof response !== 'object') {
      return null;
    }

    const record = Array.isArray(response) ? response[0] : response;
    if (!record || typeof record !== 'object') {
      return null;
    }

    const phoneNumber = record.PhoneNumber || record.phoneNumber || '';
    if (!phoneNumber) {
      return null;
    }

    return {
      phoneNumber: String(phoneNumber),
      name: String(record.Name || record.name || 'Customer'),
      email: String(record.Email || record.email || fallbackEmail),
      birthDate: String(record.BirthDate || record.birthDate || record.Birthday || ''),
      tier: getTierName(record.Tier || record.tier),
      point: Number(record.Point ?? record.point ?? 0) || 0,
    };
  }
}
