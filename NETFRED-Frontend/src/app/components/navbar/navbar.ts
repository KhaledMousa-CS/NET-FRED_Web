import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class NavbarComponent implements OnInit {
  isScrolled: boolean = false;
  isMobileMenuOpen: boolean = false;
  
  navItems = [
    { label: 'الرئيسية', route: '/home', icon: 'fas fa-home' },
    { label: 'المميزات', route: '/features', icon: 'fas fa-star' },
    { label: 'التحميل', route: '/download', icon: 'fas fa-download' },
    { label: 'الفريق', route: '/team', icon: 'fas fa-users' },
    { label: 'تواصل معنا', route: '/contact', icon: 'fas fa-envelope' }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.checkScroll();
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.checkScroll();
  }

  checkScroll(): void {
    this.isScrolled = window.pageYOffset > 50;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    
    // Prevent body scroll when menu is open
    if (this.isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
    document.body.style.overflow = '';
  }

  navigateToChat(): void {
    this.closeMobileMenu();
    this.router.navigate(['/chat']);
  }

  isActiveRoute(route: string): boolean {
    return this.router.url === route;
  }
}