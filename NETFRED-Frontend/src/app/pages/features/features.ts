import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Feature {
  icon: string;
  title: string;
  description: string;
  details: string[];
  color: string;
}

interface UseCaseItem {
  icon: string;
  title: string;
  description: string;
  users: string;
}

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.html',
  styleUrls: ['./features.scss']
})
export class FeaturesComponent implements OnInit {
  selectedFeature: number = 0;

  mainFeatures: Feature[] = [
    {
      icon: 'fas fa-user-secret',
      title: 'إخفاء الهوية الكامل',
      description: 'حماية هويتك الرقمية من اللحظة الأولى',
      details: [
        'تغيير عنوان MAC للجهاز تلقائياً',
        'تشفير اتصال الإنترنت بالكامل',
        'إخفاء موقعك الجغرافي الحقيقي',
        'منع تتبع البصمة الرقمية'
      ],
      color: '#4A90E2'
    },
    {
      icon: 'fas fa-brain',
      title: 'كشف التتبع الذكي',
      description: 'نظام ذكاء اصطناعي لكشف محاولات التتبع',
      details: [
        'مراقبة حركة البيانات في الوقت الفعلي',
        'كشف السلوك المشبوه تلقائياً',
        'تحليل أنماط الاتصال غير الطبيعية',
        'تقييم مستوى الخطر فوراً'
      ],
      color: '#9B59B6'
    },
    {
      icon: 'fas fa-shield-virus',
      title: 'تحليل سمعة السيرفرات',
      description: 'فحص أمان الوجهات قبل الاتصال',
      details: [
        'قاعدة بيانات عالمية للسيرفرات الخطرة',
        'فحص تاريخ السيرفر الأمني',
        'منع الاتصال بالمواقع المشبوهة',
        'تحذيرات فورية عند الخطر'
      ],
      color: '#E74C3C'
    },
    {
      icon: 'fas fa-robot',
      title: 'استجابة تلقائية',
      description: 'اتخاذ القرارات الأمنية بشكل تلقائي',
      details: [
        'إعادة تكوين الهوية عند الخطر',
        'قطع الاتصال بالمصادر المشبوهة',
        'تأمين البيانات الحساسة',
        'إنشاء تقارير أمنية تفصيلية'
      ],
      color: '#16A085'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'لوحة تحكم متقدمة',
      description: 'مراقبة شاملة لحالة الأمان',
      details: [
        'عرض مباشر لحالة الحماية',
        'إحصائيات مفصلة عن التهديدات',
        'سجل كامل للأنشطة',
        'تخصيص الإعدادات بسهولة'
      ],
      color: '#F39C12'
    },
    {
      icon: 'fas fa-code',
      title: 'مفتوح المصدر',
      description: 'شفافية كاملة وقابل للتطوير',
      details: [
        'كود مفتوح المصدر على GitHub',
        'مراجعة مستمرة من المجتمع',
        'سهولة المساهمة والتطوير',
        'تحديثات منتظمة ومجانية'
      ],
      color: '#3498DB'
    }
  ];

  useCases: UseCaseItem[] = [
    {
      icon: 'fas fa-shield-alt',
      title: 'المستخدمين العاديين',
      description: 'حماية تلقائية من التتبع والنصب الإلكتروني',
      users: 'للأفراد'
    },
    {
      icon: 'fas fa-laptop-code',
      title: 'خبراء الأمن السيبراني',
      description: 'بيئة متقدمة لاختبار واكتشاف الثغرات',
      users: 'للمحترفين'
    },
    {
      icon: 'fas fa-user-tie',
      title: 'الصحفيين والنشطاء',
      description: 'حماية كاملة للهوية والخصوصية أثناء العمل',
      users: 'للمهنيين'
    },
    {
      icon: 'fas fa-graduation-cap',
      title: 'الباحثين والطلاب',
      description: 'أداة تعليمية لفهم الأمن السيبراني عملياً',
      users: 'للتعليم'
    }
  ];

  stats = [
    { value: '99.9%', label: 'نسبة الحماية', icon: 'fas fa-shield-alt' },
    { value: '<1ms', label: 'وقت الاستجابة', icon: 'fas fa-tachometer-alt' },
    { value: '24/7', label: 'مراقبة مستمرة', icon: 'fas fa-eye' },
    { value: '100%', label: 'مفتوح المصدر', icon: 'fas fa-code-branch' }
  ];

  ngOnInit(): void {}

  selectFeature(index: number): void {
    this.selectedFeature = index;
  }

  getSelectedFeature(): Feature {
    return this.mainFeatures[this.selectedFeature];
  }
}