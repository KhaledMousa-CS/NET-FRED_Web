import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent),
    title: 'NetFred - حماية متقدمة لخصوصيتك'
  },
  {
    path: 'features',
    loadComponent: () => import('./pages/features/features').then(m => m.FeaturesComponent),
    title: 'المميزات - NetFred'
  },
  {
    path: 'download',
    loadComponent: () => import('./pages/download/download').then(m => m.DownloadComponent),
    title: 'التحميل - NetFred'
  },
  {
    path: 'team',
    loadComponent: () => import('./pages/team/team').then(m => m.TeamComponent),
    title: 'الفريق - NetFred'
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then(m => m.ContactComponent),
    title: 'تواصل معنا - NetFred'
  },
  {
    path: 'chat',
    loadComponent: () => import('./pages/chat/chat').then(m => m.ChatComponent),
    title: 'الشات بوت - NetFred'
  },
  {
    path: '**',
    redirectTo: '/home'
  }
];