import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss']
})
export class ContactComponent {
  formData: ContactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isSubmitting: boolean = false;
  submitSuccess: boolean = false;
  submitError: boolean = false;

  contactInfo = [
    {
      icon: 'fas fa-envelope',
      title: 'البريد الإلكتروني',
      value: 'support@netfred.com',
      link: 'mailto:support@netfred.com',
      color: '#4A90E2'
    },
    {
      icon: 'fab fa-github',
      title: 'GitHub',
      value: 'github.com/netfred',
      link: 'https://github.com/netfred',
      color: '#333333'
    },
    {
      icon: 'fab fa-telegram',
      title: 'Telegram',
      value: 't.me/netfred',
      link: 'https://t.me/netfred',
      color: '#0088cc'
    },
    {
      icon: 'fab fa-discord',
      title: 'Discord',
      value: 'discord.gg/netfred',
      link: 'https://discord.gg/netfred',
      color: '#5865F2'
    }
  ];

  faqs = [
    {
      question: 'كم يستغرق الرد على الاستفسارات؟',
      answer: 'نحن نسعى للرد على جميع الاستفسارات خلال 24 ساعة من استلامها.'
    },
    {
      question: 'هل يمكنني المساهمة في المشروع؟',
      answer: 'بالتأكيد! NetFred مفتوح المصدر ونرحب بجميع المساهمات. تفضل بزيارة صفحة GitHub الخاصة بنا.'
    },
    {
      question: 'هل تقدمون دعماً فنياً مباشراً؟',
      answer: 'نعم، نوفر دعماً فنياً عبر البريد الإلكتروني والشات. للحالات العاجلة، يمكنك التواصل معنا عبر Telegram.'
    }
  ];

  onSubmit(): void {
    if (!this.isFormValid()) {
      return;
    }

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = false;

    // Simulate form submission
    setTimeout(() => {
      // In real application, send data to backend
      console.log('Form data:', this.formData);
      
      this.isSubmitting = false;
      this.submitSuccess = true;
      
      // Reset form after success
      setTimeout(() => {
        this.resetForm();
        this.submitSuccess = false;
      }, 3000);
    }, 1500);
  }

  isFormValid(): boolean {
    return !!(
      this.formData.name.trim() &&
      this.formData.email.trim() &&
      this.formData.subject.trim() &&
      this.formData.message.trim() &&
      this.isValidEmail(this.formData.email)
    );
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  resetForm(): void {
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}