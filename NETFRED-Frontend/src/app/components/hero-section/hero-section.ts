import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './hero-section.html',
  styleUrls: ['./hero-section.scss']
})
export class HeroSectionComponent implements OnInit, OnDestroy {
  // Typing animation
  typedText: string = '';
  fullText: string = 'نحمي هويتك الرقمية بذكاء اصطناعي متقدم';
  typingSpeed: number = 100;
  private typingInterval: any;

  // Stats counters
  stats = [
    { value: 0, target: 10000, label: 'مستخدم نشط', icon: 'fas fa-users', suffix: '+' },
    { value: 0, target: 99, label: 'نسبة الحماية', icon: 'fas fa-shield-alt', suffix: '%' },
    { value: 0, target: 24, label: 'دعم فني', icon: 'fas fa-clock', suffix: '/7' },
    { value: 0, target: 50, label: 'دولة', icon: 'fas fa-globe', suffix: '+' }
  ];

  // Features highlights
  features = [
    { icon: 'fas fa-user-secret', text: 'إخفاء كامل للهوية' },
    { icon: 'fas fa-brain', text: 'كشف ذكي للتتبع' },
    { icon: 'fas fa-lock', text: 'تشفير متقدم' },
    { icon: 'fas fa-shield-virus', text: 'حماية من الهجمات' }
  ];

  ngOnInit(): void {
    this.startTypingAnimation();
    this.animateStats();
  }

  ngOnDestroy(): void {
    if (this.typingInterval) {
      clearInterval(this.typingInterval);
    }
  }

  startTypingAnimation(): void {
    let index = 0;
    this.typingInterval = setInterval(() => {
      if (index < this.fullText.length) {
        this.typedText += this.fullText.charAt(index);
        index++;
      } else {
        clearInterval(this.typingInterval);
      }
    }, this.typingSpeed);
  }

  animateStats(): void {
    this.stats.forEach((stat, index) => {
      const duration = 2000;
      const steps = 60;
      const increment = stat.target / steps;
      let current = 0;
      
      setTimeout(() => {
        const interval = setInterval(() => {
          current += increment;
          if (current >= stat.target) {
            stat.value = stat.target;
            clearInterval(interval);
          } else {
            stat.value = Math.floor(current);
          }
        }, duration / steps);
      }, index * 200);
    });
  }

  scrollToFeatures(): void {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}