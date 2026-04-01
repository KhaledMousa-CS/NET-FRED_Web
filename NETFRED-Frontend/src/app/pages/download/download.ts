import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DownloadOption {
  platform: string;
  icon: string;
  version: string;
  size: string;
  requirements: string[];
  downloadUrl: string;
  color: string;
}

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-download',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './download.html',
  styleUrls: ['./download.scss']
})
export class DownloadComponent {
  selectedPlatform: string = 'linux';

  downloadOptions: DownloadOption[] = [
    // {
    //   platform: 'windows',
    //   icon: 'fab fa-windows',
    //   version: 'v1.0.0',
    //   size: '125 MB',
    //   requirements: ['Windows 10/11 (64-bit)', 'RAM: 4GB+', 'Storage: 500MB'],
    //   downloadUrl: '#',
    //   color: '#0078D4'
    // },
    {
      platform: 'linux',
      icon: 'fab fa-linux',
      version: 'v1.0.0',
      size: '98 MB',
      requirements: ['Ubuntu 20.04+', 'RAM: 2GB+', 'Storage: 500MB'],
      downloadUrl: '#',
      color: '#FCC624'
    }
    // {
    //   platform: 'macos',
    //   icon: 'fab fa-apple',
    //   version: 'v1.0.0',
    //   size: '115 MB',
    //   requirements: ['macOS 11+', 'RAM: 4GB+', 'Storage: 500MB'],
    //   downloadUrl: '#',
    //   color: '#000000'
    // }
  ];

  features: Feature[] = [
    {
      icon: 'fas fa-rocket',
      title: 'سهل التثبيت',
      description: 'تثبيت سريع وبسيط في خطوات معدودة'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'آمن تماماً',
      description: 'مفتوح المصدر وخالي من البرمجيات الخبيثة'
    },
    {
      icon: 'fas fa-sync-alt',
      title: 'تحديثات تلقائية',
      description: 'احصل على أحدث المميزات تلقائياً'
    },
    {
      icon: 'fas fa-headset',
      title: 'دعم فني',
      description: 'دعم فني متاح على مدار الساعة'
    }
  ];

  installationSteps = [
    {
      step: 1,
      title: 'التحميل',
      description: 'اختر نظام التشغيل المناسب وابدأ التحميل',
      icon: 'fas fa-download'
    },
    {
      step: 2,
      title: 'التثبيت',
      description: 'قم بتشغيل ملف التثبيت واتبع التعليمات',
      icon: 'fas fa-cog'
    },
    {
      step: 3,
      title: 'الإعداد',
      description: 'أكمل معالج الإعداد الأولي للنظام',
      icon: 'fas fa-sliders-h'
    },
    {
      step: 4,
      title: 'البدء',
      description: 'ابدأ استخدام NetFred واحمِ خصوصيتك',
      icon: 'fas fa-check-circle'
    }
  ];

  stats = [
    { value: '10K+', label: 'تحميل', icon: 'fas fa-download' },
    { value: '4.9', label: 'تقييم', icon: 'fas fa-star' },
    { value: '24/7', label: 'دعم', icon: 'fas fa-headset' },
    { value: '100%', label: 'مجاني', icon: 'fas fa-gift' }
  ];

  selectPlatform(platform: string): void {
    this.selectedPlatform = platform;
  }

  getSelectedOption(): DownloadOption {
    return this.downloadOptions.find(opt => opt.platform === this.selectedPlatform)!;
  }

  downloadFile(): void {
    const selected = this.getSelectedOption();
    console.log('Downloading for:', selected.platform);
    // In real application, trigger actual download
    alert(`جارٍ تحميل NetFred لـ ${this.getPlatformName(selected.platform)}...`);
  }

  getPlatformName(platform: string): string {
    const names: { [key: string]: string } = {
      // windows: 'Windows',
      linux: 'Linux'
      // macos: 'macOS'
    };
    return names[platform] || platform;
  }
}