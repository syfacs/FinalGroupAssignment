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

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Key used to save the logged-in customer in browser localStorage
  private readonly sessionStorageKey = 'loyalman_customer_session';

  // Injects HttpClient (JwtInterceptor automatically attaches the Bearer token)
  constructor(private http: HttpClient) {}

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

  // Logs in a customer with email & password and saves their session to localStorage
  async login(email: string, password: string): Promise<CustomerSession> {
    const url = `${environment.apiBaseUrl}/api/MemberLogin/CheckEmailPassword`;
    const body: EmailLoginRequest = {
      Email: email.trim(),
      Password: password,
    };

    const response = await firstValueFrom(this.http.post<any>(url, body));
    const session = this.parseMemberResponse(response, email.trim());

    if (!session) {
      throw new Error('Invalid email or password');
    }

    this.saveSession(session);
    return session;
  }

  // Gets the latest customer name & points from the API and updates localStorage
  async fetchMemberDetails(phoneNumber: string): Promise<CustomerSession> {
    const url = `${environment.apiBaseUrl}/api/MemberDetails/GetMemberDetails`;
    const response = await firstValueFrom(
      this.http.post<any>(url, { PhoneNumber: phoneNumber })
    );

    const current = this.getSession();
    const updated = this.parseMemberResponse(response, current?.email || '');

    if (!updated) {
      throw new Error('Could not load member details');
    }

    this.saveSession(updated);
    return updated;
  }

  // Saves the customer session as JSON in browser localStorage
  saveSession(session: CustomerSession): void {
    localStorage.setItem(this.sessionStorageKey, JSON.stringify(session));
  }

  // Reads the saved customer session from localStorage, or returns null if logged out
  getSession(): CustomerSession | null {
    const saved = localStorage.getItem(this.sessionStorageKey);
    if (!saved) {
      return null;
    }

    try {
      return JSON.parse(saved) as CustomerSession;
    } catch {
      return null;
    }
  }

  // Returns true if a logged-in customer session with a phone number exists
  isLoggedIn(): boolean {
    const session = this.getSession();
    return Boolean(session && session.phoneNumber);
  }

  // Removes the customer session from localStorage on log out
  logout(): void {
    localStorage.removeItem(this.sessionStorageKey);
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
      point: Number(record.Point ?? record.point ?? 0) || 0,
    };
  }
}
