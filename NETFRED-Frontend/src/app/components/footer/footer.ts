import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.html',
  styleUrls: ['./footer.scss']
})
export class FooterComponent {
  currentYear: number = new Date().getFullYear();

  quickLinks = [
    { label: 'الرئيسية', route: '/home' },
    { label: 'المميزات', route: '/features' },
    { label: 'التحميل', route: '/download' },
    { label: 'الفريق', route: '/team' },
    {label:'شات بوت' , route: '/chat'},
    {label:'تواصل معنا' , route: '/contact'},
  ];

  resources = [
    { label: 'التوثيق', route: '/docs' },
    { label: 'الدعم الفني', route: '/support' },
    { label: 'الأسئلة الشائعة', route: '/faq' },
    { label: 'تواصل معنا', route: '/contact' },
  ];

  socialLinks = [
    { icon: 'fab fa-github', url: 'https://github.com/netfred', label: 'GitHub' },
    { icon: 'fab fa-twitter', url: 'https://twitter.com/netfred', label: 'Twitter' },
    { icon: 'fab fa-linkedin', url: 'https://linkedin.com/company/netfred', label: 'LinkedIn' },
    { icon: 'fab fa-telegram', url: 'https://t.me/netfred', label: 'Telegram' },
  ];

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
