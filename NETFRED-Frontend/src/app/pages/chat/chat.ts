import { Component, ViewChild, ElementRef, AfterViewChecked, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatbotService } from '../../services/chatbot';
import { marked } from 'marked';

interface Message {
  id: number;
  text: string;
  formattedText?: string;
  isUser: boolean;
  timestamp: Date;
  isTyping?: boolean;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrls: ['./chat.scss']
})
export class ChatComponent implements AfterViewChecked, OnInit {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;
  @ViewChild('messageInput') messageInput!: ElementRef;

  messages: Message[] = [];
  userMessage: string = '';
  isTyping: boolean = false;
  isSending: boolean = false;
  quickReplies: string[] = [];
  backendAvailable: boolean = false;

  constructor(private chatbotService: ChatbotService) {
    marked.use({ gfm: true, breaks: true });
  }

  async ngOnInit(): Promise<void> {
    // Check if backend is available
    this.backendAvailable = await this.chatbotService.checkHealth();

    // Load quick replies
    this.quickReplies = this.chatbotService.getQuickReplies();

    // Add welcome message
    const welcomeMessage = this.backendAvailable
      ? 'مرحباً! أنا NET FRED AI، خبير الأمن السيبراني والقرصنة الأخلاقية. كيف يمكنني مساعدتك اليوم؟'
      : 'مرحباً! أنا مساعد NetFred الذكي. كيف يمكنني مساعدتك اليوم؟ (ملاحظة: الخادم غير متصل حالياً)';

    await this.addMessage(welcomeMessage, false);
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  private async addMessage(text: string, isUser: boolean, id?: number) {
    const messageId = id || (this.messages.length > 0 ? Math.max(...this.messages.map(m => m.id)) + 1 : 1);
    let formattedText = text;
    try {
      const parsed = await marked.parse(text);
      formattedText = parsed;
    } catch (e) {
      console.error('Error parsing markdown:', e);
    }
    this.messages.push({
      id: messageId,
      text: text,
      formattedText: formattedText,
      isUser: isUser,
      timestamp: new Date()
    });
  }

  async sendMessage(): Promise<void> {
    if (!this.userMessage.trim() || this.isSending) {
      return;
    }

    const userMsg = this.userMessage.trim();
    this.isSending = true;

    // Add user message
    // Add user message
    await this.addMessage(userMsg, true);

    this.userMessage = '';
    this.isTyping = true;

    // Check if backend is available
    if (!this.backendAvailable) {
      // Fallback to offline mode
      setTimeout(() => {
        this.addMessage('عذراً، الخادم غير متصل حالياً. يرجى التأكد من تشغيل خادم FastAPI والمحاولة مرة أخرى.', false);
        this.isTyping = false;
        this.isSending = false;
      }, 500);
      return;
    }

    // Use streaming response from backend
    try {
      let fullResponse = '';
      const botMessageId = (this.messages.length > 0 ? Math.max(...this.messages.map(m => m.id)) + 1 : 1);

      // Add an empty bot message that will be updated with streaming content
      this.messages.push({
        id: botMessageId,
        text: '',
        formattedText: '',
        isUser: false,
        timestamp: new Date()
      });

      this.isTyping = false;

      await this.chatbotService.sendMessageStreamFetch(userMsg, async (chunk) => {
        if (chunk.error) {
          // Handle error
          const botMessage = this.messages.find(m => m.id === botMessageId);
          if (botMessage) {
            botMessage.text = chunk.error;
            const parsed = await marked.parse(chunk.error);
            botMessage.formattedText = parsed;
          }
          this.isSending = false;
        } else if (chunk.content) {
          // Update the bot message with new content
          fullResponse += chunk.content;
          const botMessage = this.messages.find(m => m.id === botMessageId);
          if (botMessage) {
            botMessage.text = fullResponse;
            const parsed = await marked.parse(fullResponse);
            botMessage.formattedText = parsed;
          }
        }

        if (chunk.done) {
          this.isSending = false;
        }
      });
    } catch (error) {
      console.error('Error sending message:', error);
      this.addMessage('عذراً، حدث خطأ أثناء الاتصال بالخادم. يرجى المحاولة مرة أخرى.', false);
      this.isTyping = false;
      this.isSending = false;
    }
  }

  sendQuickReply(reply: string): void {
    this.userMessage = reply;
    this.sendMessage();
  }

  private scrollToBottom(): void {
    try {
      if (this.messagesContainer) {
        this.messagesContainer.nativeElement.scrollTop =
          this.messagesContainer.nativeElement.scrollHeight;
      }
    } catch (err) {
      console.error('Scroll error:', err);
    }
  }

  async clearChat(): Promise<void> {
    try {
      // Clear session on backend
      if (this.backendAvailable) {
        await this.chatbotService.clearSession();
      }

      // Reset messages
      const welcomeMessage = this.backendAvailable
        ? 'مرحباً! أنا NET FRED AI، خبير الأمن السيبراني والقرصنة الأخلاقية. كيف يمكنني مساعدتك اليوم؟'
        : 'مرحباً! أنا مساعد NetFred الذكي. كيف يمكنني مساعدتك اليوم؟ (ملاحظة: الخادم غير متصل حالياً)';

      this.messages = [];
      await this.addMessage(welcomeMessage, false, 1);
    } catch (error) {
      console.error('Error clearing chat:', error);
    }
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString('ar-EG', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}