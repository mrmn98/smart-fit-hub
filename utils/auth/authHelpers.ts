// انواع کاربران
export type UserRole = 'athlete' | 'coach' | 'admin' | 'financial' | 'inspection';

export interface User {
  id: string;
  nationalCode: string;
  phone: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  role: UserRole;
  height?: number;
  weight?: number;
  level?: 'beginner' | 'intermediate' | 'professional';
  interests?: string[];
}

// مدیریت احراز هویت
export class AuthService {
  private static currentUser: User | null = null;

  static async sendOTP(phone: string): Promise<boolean> {
    // شبیه‌سازی ارسال OTP
    console.log(`ارسال کد به شماره: ${phone}`);
    return true;
  }

  static async verifyOTP(phone: string, code: string): Promise<boolean> {
    // شبیه‌سازی بررسی کد
    return code === '123456';
  }

  static async login(nationalCode: string, password: string): Promise<User | null> {
    // کاربر اصلی مدیریت
    if (nationalCode === '4271258512' && password === '8080') {
      this.currentUser = {
        id: '1',
        nationalCode,
        phone: '024556600',
        firstName: 'مدیر',
        lastName: 'سیستم',
        birthDate: '1360-01-01',
        role: 'admin'
      };
      return this.currentUser;
    }

    // سایر کاربران
    const users = await this.getUsers();
    const user = users.find(u => u.nationalCode === nationalCode);
    
    if (user) {
      this.currentUser = user;
      return user;
    }

    return null;
  }

  static async getUsers(): Promise<User[]> {
    return [
      {
        id: '2',
        nationalCode: '1234567890',
        phone: '09123456789',
        firstName: 'رضا',
        lastName: 'محمدی',
        birthDate: '1375-05-15',
        role: 'coach',
        height: 180,
        weight: 75
      },
      {
        id: '3',
        nationalCode: '0987654321',
        phone: '09129876543',
        firstName: 'سارا',
        lastName: 'احمدی',
        birthDate: '1378-08-22',
        role: 'athlete',
        height: 165,
        weight: 55,
        level: 'intermediate',
        interests: ['یوگا', 'پیلاتس']
      }
    ];
  }

  static getCurrentUser(): User | null {
    return this.currentUser;
  }

  static logout(): void {
    this.currentUser = null;
  }

  static hasAccess(requiredRole: UserRole): boolean {
    if (!this.currentUser) return false;
    return this.currentUser.role === requiredRole;
  }
}