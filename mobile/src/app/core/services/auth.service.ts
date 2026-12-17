import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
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
  // Key used to store the logged-in customer session in browser localStorage
  private readonly sessionStorageKey = 'loyalman_customer_session';

  // Injects HttpClient (JWT token is attached automatically by JwtInterceptor)
  constructor(private http: HttpClient) {}

  // Registers a new customer account via POST /api/MemberLogin/RegisterMember
  register(input: RegisterFormInput): Observable<any> {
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

    return this.http.post<any>(url, body);
  }

  // Logs in a customer using email & password and saves their session to localStorage
  login(email: string, password: string): Observable<CustomerSession> {
    const url = `${environment.apiBaseUrl}/api/MemberLogin/CheckEmailPassword`;
    const body: EmailLoginRequest = {
      Email: email.trim(),
      Password: password,
    };

    return this.http.post<any>(url, body).pipe(
      map((response) => {
        const session = this.parseMemberResponse(response, email.trim());
        if (!session) {
          throw new Error('Invalid email or password');
        }
        return session;
      }),
      tap((session) => this.saveSession(session))
    );
  }

  // Fetches the latest customer profile & points balance from the API and updates localStorage
  fetchMemberDetails(phoneNumber: string): Observable<CustomerSession> {
    const url = `${environment.apiBaseUrl}/api/MemberDetails/GetMemberDetails`;
    const body = { PhoneNumber: phoneNumber };

    return this.http.post<any>(url, body).pipe(
      map((response) => {
        const current = this.getSession();
        const updated = this.parseMemberResponse(response, current?.email || '');
        if (!updated) {
          throw new Error('Could not load member details');
        }
        return updated;
      }),
      tap((session) => this.saveSession(session))
    );
  }

  // Saves the logged-in customer session as JSON in browser localStorage
  saveSession(session: CustomerSession): void {
    localStorage.setItem(this.sessionStorageKey, JSON.stringify(session));
  }

  // Reads the logged-in customer session from localStorage, or returns null if not logged in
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

  // Returns true if a customer is currently logged in with a valid phone number
  isLoggedIn(): boolean {
    const session = this.getSession();
    return Boolean(session && session.phoneNumber);
  }

  // Clears the saved customer session from localStorage when logging out
  logout(): void {
    localStorage.removeItem(this.sessionStorageKey);
  }

  // Converts the API member response (PascalCase or camelCase) into a clean CustomerSession
  private parseMemberResponse(response: any, fallbackEmail: string): CustomerSession | null {
    if (!response || typeof response !== 'object') {
      return null;
    }

    // Some endpoints return an array containing one member record
    const record = Array.isArray(response) ? response[0] : response;
    if (!record || typeof record !== 'object') {
      return null;
    }

    const phoneNumber = record.PhoneNumber || record.phoneNumber || '';
    if (!phoneNumber) {
      return null;
    }

    const rawPoint = record.Point ?? record.point ?? 0;

    return {
      phoneNumber: String(phoneNumber),
      name: String(record.Name || record.name || 'Customer'),
      email: String(record.Email || record.email || fallbackEmail),
      birthDate: String(record.BirthDate || record.birthDate || record.Birthday || ''),
      point: Number(rawPoint) || 0,
    };
  }
}
