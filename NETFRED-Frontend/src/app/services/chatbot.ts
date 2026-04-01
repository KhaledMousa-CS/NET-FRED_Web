import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ChatMessage {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export interface ChatResponse {
  message: string;
  suggestions?: string[];
}

export interface StreamChunk {
  content: string;
  done: boolean;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  private messageIdCounter = 1;
  private apiUrl = environment.apiUrl;
  private sessionId: string;

  constructor() {
    // Generate a unique session ID for this browser session
    this.sessionId = this.generateSessionId();
  }

  /**
   * Generate a unique session ID
   */
  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Send a message and get streaming response from the AI backend
   */
  sendMessageStream(message: string): Observable<StreamChunk> {
    const subject = new Subject<StreamChunk>();

    // Create EventSource for Server-Sent Events
    const eventSource = new EventSource(
      `${this.apiUrl}/chat?session_id=${this.sessionId}&content=${encodeURIComponent(message)}`
    );

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        subject.next(data);

        if (data.done || data.error) {
          eventSource.close();
          subject.complete();
        }
      } catch (error) {
        console.error('Error parsing SSE data:', error);
        subject.error(error);
        eventSource.close();
      }
    };

    eventSource.onerror = (error) => {
      console.error('EventSource error:', error);
      subject.error(error);
      eventSource.close();
    };

    return subject.asObservable();
  }

  /**
   * Send a message using fetch with streaming support (alternative method)
   */
  async sendMessageStreamFetch(message: string, onChunk: (chunk: StreamChunk) => void): Promise<void> {
    try {
      const response = await fetch(`${this.apiUrl}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: message,
          session_id: this.sessionId
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('Response body is not readable');
      }

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.substring(6));
              onChunk(data);

              if (data.done || data.error) {
                return;
              }
            } catch (e) {
              console.error('Error parsing chunk:', e);
            }
          }
        }
      }
    } catch (error) {
      console.error('Fetch streaming error:', error);
      onChunk({
        content: '',
        done: true,
        error: 'فشل الاتصال بالخادم. يرجى التحقق من تشغيل الخادم والمحاولة مرة أخرى.'
      });
    }
  }

  /**
   * Analyze threat using the backend
   */
  async analyzeThreat(message: string): Promise<any> {
    try {
      const response = await fetch(`${this.apiUrl}/analyze-threat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: message,
          session_id: this.sessionId
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Threat analysis error:', error);
      throw error;
    }
  }

  /**
   * Clear the conversation session
   */
  async clearSession(): Promise<void> {
    try {
      const response = await fetch(`${this.apiUrl}/clear-session/${this.sessionId}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Generate a new session ID after clearing
      this.sessionId = this.generateSessionId();
    } catch (error) {
      console.error('Clear session error:', error);
      throw error;
    }
  }

  /**
   * Check backend health
   */
  async checkHealth(): Promise<boolean> {
    try {
      const response = await fetch(`${this.apiUrl}/health`);
      return response.ok;
    } catch (error) {
      console.error('Health check error:', error);
      return false;
    }
  }

  /**
   * Generate unique message ID
   */
  generateMessageId(): number {
    return this.messageIdCounter++;
  }

  /**
   * Get quick reply suggestions
   */
  getQuickReplies(): string[] {
    return [
      'ما هي أفضل ممارسات الأمن السيبراني؟',
      'كيف أحمي نفسي من التصيد الاحتيالي؟',
      'ما هو الفرق بين VPN و Proxy؟',
      'كيف أكتشف البرمجيات الخبيثة؟',
      'ما هي أدوات اختبار الاختراق؟'
    ];
  }

  /**
   * Get FAQ list
   */
  getFAQs(): Array<{ question: string; answer: string }> {
    return [
      {
        question: 'ما هو NET FRED AI؟',
        answer: 'مساعد ذكي متخصص في الأمن السيبراني والقرصنة الأخلاقية مع خبرة 15+ سنة.'
      },
      {
        question: 'هل يمكنني الحصول على مساعدة في اختبار الاختراق؟',
        answer: 'نعم، يمكنني مساعدتك في اختبار الاختراق الأخلاقي والقانوني فقط.'
      },
      {
        question: 'كيف يعمل النظام؟',
        answer: 'يستخدم النظام نموذج Groq AI المتقدم لتقديم استشارات أمنية دقيقة.'
      },
      {
        question: 'هل النظام آمن؟',
        answer: 'نعم، جميع المحادثات محمية ولا نخزن بيانات حساسة.'
      },
      {
        question: 'ما هي حدود النظام الأخلاقية؟',
        answer: 'لا نقدم مساعدة في الأنشطة غير القانونية أو الضارة، فقط الأمن الدفاعي والقرصنة الأخلاقية.'
      }
    ];
  }

  /**
   * Get current session ID
   */
  getSessionId(): string {
    return this.sessionId;
  }
}