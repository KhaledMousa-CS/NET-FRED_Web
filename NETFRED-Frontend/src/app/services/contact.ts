import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  timestamp?: Date;
}

export interface ContactInfo {
  type: string;
  icon: string;
  title: string;
  value: string;
  link: string;
  color: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private readonly API_ENDPOINT = '/api/contact'; // Replace with actual API endpoint

  constructor() {}

  /**
   * Submit contact form
   */
  submitContactForm(formData: ContactFormData): Observable<ContactResponse> {
    // Validate form data
    if (!this.validateFormData(formData)) {
      return throwError(() => new Error('Invalid form data'));
    }

    // Simulate API call
    // In production, replace with actual HTTP request
    const response: ContactResponse = {
      success: true,
      message: 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.',
      timestamp: new Date()
    };

    // Simulate network delay
    return of(response).pipe(delay(1500));

    // In production, use HttpClient:
    // return this.http.post<ContactResponse>(this.API_ENDPOINT, formData);
  }

  /**
   * Validate form data
   */
  private validateFormData(data: ContactFormData): boolean {
    if (!data.name || data.name.trim().length < 2) {
      return false;
    }

    if (!data.email || !this.isValidEmail(data.email)) {
      return false;
    }

    if (!data.subject || data.subject.trim().length < 3) {
      return false;
    }

    if (!data.message || data.message.trim().length < 10) {
      return false;
    }

    return true;
  }

  /**
   * Validate email format
   */
  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Get contact information
   */
  getContactInfo(): ContactInfo[] {
    return [
      {
        type: 'email',
        icon: 'fas fa-envelope',
        title: 'البريد الإلكتروني',
        value: 'support@netfred.com',
        link: 'mailto:support@netfred.com',
        color: '#4A90E2'
      },
      {
        type: 'github',
        icon: 'fab fa-github',
        title: 'GitHub',
        value: 'github.com/netfred',
        link: 'https://github.com/netfred',
        color: '#333333'
      },
      {
        type: 'telegram',
        icon: 'fab fa-telegram',
        title: 'Telegram',
        value: 't.me/netfred',
        link: 'https://t.me/netfred',
        color: '#0088cc'
      },
      {
        type: 'discord',
        icon: 'fab fa-discord',
        title: 'Discord',
        value: 'discord.gg/netfred',
        link: 'https://discord.gg/netfred',
        color: '#5865F2'
      },
      {
        type: 'twitter',
        icon: 'fab fa-twitter',
        title: 'Twitter',
        value: '@netfred',
        link: 'https://twitter.com/netfred',
        color: '#1DA1F2'
      },
      {
        type: 'linkedin',
        icon: 'fab fa-linkedin',
        title: 'LinkedIn',
        value: 'NetFred',
        link: 'https://linkedin.com/company/netfred',
        color: '#0077B5'
      }
    ];
  }

  /**
   * Get FAQs for contact page
   */
  getFAQs(): Array<{ question: string; answer: string }> {
    return [
      {
        question: 'كم يستغرق الرد على الاستفسارات؟',
        answer: 'نحن نسعى للرد على جميع الاستفسارات خلال 24 ساعة من استلامها. في حالات الطوارئ، يمكنك التواصل معنا عبر Telegram للحصول على رد أسرع.'
      },
      {
        question: 'هل يمكنني المساهمة في المشروع؟',
        answer: 'بالتأكيد! NetFred مفتوح المصدر ونرحب بجميع المساهمات. تفضل بزيارة صفحة GitHub الخاصة بنا واطلع على دليل المساهمة.'
      },
      {
        question: 'هل تقدمون دعماً فنياً مباشراً؟',
        answer: 'نعم، نوفر دعماً فنياً عبر البريد الإلكتروني والشات. للحالات العاجلة، يمكنك التواصل معنا عبر Telegram أو Discord.'
      },
      {
        question: 'هل يمكنني طلب ميزة جديدة؟',
        answer: 'بالطبع! نحن نرحب بجميع الاقتراحات. يمكنك فتح Issue على GitHub أو مراسلتنا مباشرة بالميزة التي تريدها.'
      },
      {
        question: 'هل تقبلون التبرعات؟',
        answer: 'NetFred مجاني بالكامل ولا نطلب تبرعات. لكن يمكنك دعمنا بوضع نجمة على GitHub ونشر المشروع!'
      }
    ];
  }

  /**
   * Get office hours
   */
  getOfficeHours(): Array<{ icon: string; text: string }> {
    return [
      {
        icon: 'fas fa-clock',
        text: 'متاح 24/7 عبر البريد الإلكتروني'
      },
      {
        icon: 'fas fa-comments',
        text: 'دردشة مباشرة: 9 صباحاً - 6 مساءً (بتوقيت القاهرة)'
      },
      {
        icon: 'fas fa-phone',
        text: 'دعم عاجل: متاح عبر Telegram'
      }
    ];
  }

  /**
   * Get contact form fields configuration
   */
  getFormFields(): Array<{
    name: string;
    type: string;
    label: string;
    icon: string;
    placeholder: string;
    required: boolean;
    minLength?: number;
    maxLength?: number;
  }> {
    return [
      {
        name: 'name',
        type: 'text',
        label: 'الاسم الكامل',
        icon: 'fas fa-user',
        placeholder: 'أدخل اسمك الكامل',
        required: true,
        minLength: 2,
        maxLength: 100
      },
      {
        name: 'email',
        type: 'email',
        label: 'البريد الإلكتروني',
        icon: 'fas fa-envelope',
        placeholder: 'example@email.com',
        required: true
      },
      {
        name: 'subject',
        type: 'text',
        label: 'الموضوع',
        icon: 'fas fa-tag',
        placeholder: 'موضوع الرسالة',
        required: true,
        minLength: 3,
        maxLength: 200
      },
      {
        name: 'message',
        type: 'textarea',
        label: 'الرسالة',
        icon: 'fas fa-comment-alt',
        placeholder: 'اكتب رسالتك هنا...',
        required: true,
        minLength: 10,
        maxLength: 2000
      }
    ];
  }

  /**
   * Send email verification
   */
  sendVerificationEmail(email: string): Observable<ContactResponse> {
    // Simulate sending verification email
    const response: ContactResponse = {
      success: true,
      message: 'تم إرسال رسالة التحقق إلى بريدك الإلكتروني',
      timestamp: new Date()
    };

    return of(response).pipe(delay(1000));
  }

  /**
   * Subscribe to newsletter
   */
  subscribeNewsletter(email: string): Observable<ContactResponse> {
    if (!this.isValidEmail(email)) {
      return throwError(() => new Error('Invalid email address'));
    }

    const response: ContactResponse = {
      success: true,
      message: 'تم الاشتراك في النشرة البريدية بنجاح!',
      timestamp: new Date()
    };

    return of(response).pipe(delay(1000));
  }

  /**
   * Report a bug
   */
  reportBug(bugData: {
    title: string;
    description: string;
    steps: string;
    expected: string;
    actual: string;
    system: string;
  }): Observable<ContactResponse> {
    const response: ContactResponse = {
      success: true,
      message: 'شكراً لإبلاغك عن المشكلة! سنعمل على حلها في أقرب وقت.',
      timestamp: new Date()
    };

    return of(response).pipe(delay(1500));
  }

  /**
   * Request feature
   */
  requestFeature(featureData: {
    title: string;
    description: string;
    useCase: string;
    priority: string;
  }): Observable<ContactResponse> {
    const response: ContactResponse = {
      success: true,
      message: 'شكراً لاقتراحك! سننظر فيه وسنبلغك بالتحديثات.',
      timestamp: new Date()
    };

    return of(response).pipe(delay(1500));
  }
}