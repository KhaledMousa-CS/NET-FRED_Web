import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeroSectionComponent } from '../../components/hero-section/hero-section';
import { FeatureCardComponent } from '../../components/feature-card/feature-card';
import { FooterComponent } from '../../components/footer/footer';
import {NavbarComponent} from '../../components/navbar/navbar'

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroSectionComponent, FeatureCardComponent, FooterComponent, NavbarComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent {
  features = [
    {
      icon: 'fas fa-user-secret',
      title: 'إخفاء الهوية',
      description: 'تغيير تلقائي لعنوان MAC و IP لحماية هويتك الرقمية بالكامل',
      color: '#4A90E2'
    },
    {
      icon: 'fas fa-brain',
      title: 'كشف ذكي',
      description: 'نظام AI متطور يكتشف محاولات التتبع ويحللها في الوقت الفعلي',
      color: '#9B59B6'
    },
    {
      icon: 'fas fa-shield-virus',
      title: 'حماية متقدمة',
      description: 'تحليل سمعة السيرفرات ومنع الاتصال بالمواقع الخطرة',
      color: '#E74C3C'
    },
    {
      icon: 'fas fa-lock',
      title: 'تشفير قوي',
      description: 'تشفير متعدد الطبقات لحماية بياناتك من أي اختراق',
      color: '#16A085'
    },
    {
      icon: 'fas fa-robot',
      title: 'استجابة تلقائية',
      description: 'اتخاذ قرارات أمنية فورية دون الحاجة لتدخل المستخدم',
      color: '#F39C12'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'مراقبة لحظية',
      description: 'لوحة تحكم شاملة لمتابعة حالة الأمان والتهديدات',
      color: '#3498DB'
    }
  ];

  targetAudience = [
    {
      icon: 'fas fa-users',
      title: 'المستخدمين العاديين',
      description: 'حماية بسيطة وتلقائية من النصب والتتبع'
    },
    {
      icon: 'fas fa-laptop-code',
      title: 'خبراء الأمن السيبراني',
      description: 'أدوات متقدمة لاختبار الاختراق والأمان'
    },
    {
      icon: 'fas fa-user-tie',
      title: 'الصحفيين والنشطاء',
      description: 'حماية كاملة للخصوصية والهوية الرقمية'
    }
  ];

  testimonials = [
    {
      name: 'أحمد محمد',
      role: 'باحث أمن سيبراني',
      image: 'assets/testimonials/user1.jpg',
      comment: 'NetFred أداة رائعة للباحثين. التحليل الذكي للتتبع ميزة فريدة ومفيدة جداً.',
      rating: 5
    },
    {
      name: 'سارة أحمد',
      role: 'صحفية',
      comment: 'أشعر بأمان كامل عند استخدام NetFred. الحماية التلقائية توفر راحة البال.',
      rating: 5
    },
    {
      name: 'محمد علي',
      role: 'مطور برمجيات',
      comment: 'مفتوح المصدر وسهل الاستخدام. أفضل أداة للحماية استخدمتها حتى الآن.',
      rating: 5
    }
  ];

  scrollToFeatures(): void {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
