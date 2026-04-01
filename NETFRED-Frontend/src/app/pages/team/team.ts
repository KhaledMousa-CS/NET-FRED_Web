import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TeamMemberComponent, TeamMember } from '../../components/team-member/team-member';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule, TeamMemberComponent],
  templateUrl: './team.html',
  styleUrls: ['./team.scss']
})
export class TeamComponent {
  teamMembers: TeamMember[] = [
  {
    name: 'أحمد مصطفى',
    role: 'Full Stack Developer',
    image: 'https://ui-avatars.com/api/?name=Ahmed+Mostafa&background=4A90E2&color=fff&size=400',
    bio: 'مطور ويب متكامل بخبرة في بناء تطبيقات ويب باستخدام .NET و Angular مع التركيز على الأداء وجودة الكود.',
    skills: ['C#', '.NET Core', 'Angular', 'SQL Server', 'REST APIs'],
    social: {
      github: 'https://github.com/ahmedelbhery',
      linkedin: 'https://www.linkedin.com/in/ahmedelbhery/',
      email: 'albheryahmed361@gmail.com'
    }
  },
  {
    name: 'إبراهيم زغلول',
    role: 'Full Stack Developer',
    image: 'https://ui-avatars.com/api/?name=Ibrahim+Zaghloul&background=9B59B6&color=fff&size=400',
    bio: 'مطور برمجيات مهتم ببناء تطبيقات ويب كاملة باستخدام Angular و .NET مع خبرة في تصميم قواعد البيانات.',
    skills: ['C#', '.NET Core', 'Angular', 'SQL Server', 'REST APIs'],
    social: {
      github: 'https://github.com/Ibrahimzaghloul2004',
      linkedin: 'https://www.linkedin.com/in/ibrahim-zaghloul-eid/',
      email: ' ibrahimzaghlol200@gmail.com'
    }
  },
  {
    name: 'خالد موسى',
    role: 'AI / Machine Learning Engineer',
    image: 'https://ui-avatars.com/api/?name=Khaled+Moussa&background=E74C3C&color=fff&size=400',
    bio: 'مهندس ذكاء اصطناعي متخصص في بناء نماذج تعلم الآلة وتحليل البيانات باستخدام Python.',
    skills: ['Python', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'Data Analysis'],
    social: {
      github: 'https://github.com/khaledmoussa',
      linkedin: 'https://www.linkedin.com/in/khaled-moussa/',
      email: 'khaled.moussa@example.com'
    }
  },
  {
    name: 'كريم عبدالمطلب',
    role: 'Network Security Specialist',
    image: 'https://ui-avatars.com/api/?name=Karim+Abdelmotaleb&background=16A085&color=fff&size=400',
    bio: 'متخصص في أمن الشبكات وحماية الأنظمة مع خبرة في تحليل التهديدات واختبار الاختراق.',
    skills: ['Network Security', 'Firewalls', 'Wireshark', 'IDS/IPS', 'Penetration Testing'],
    social: {
      github: 'https://github.com/karim-abdelmotaleb',
      linkedin: 'https://www.linkedin.com/in/karim-abdelmotaleb/',
      email: 'karim.abdelmotaleb@example.com'
    }
  },
  {
    name: 'حسام فاروق',
    role: 'Mobile Application Developer',
    image: 'https://ui-avatars.com/api/?name=Hossam+Farouk&background=F39C12&color=fff&size=400',
    bio: 'مطور تطبيقات موبايل يعمل على بناء تطبيقات عالية الجودة لأنظمة Android و iOS.',
    skills: ['Flutter', 'Dart', 'REST APIs', 'Firebase', 'State Management'],
    social: {
      github: 'https://github.com/hossamfarouk',
      linkedin: 'https://www.linkedin.com/in/hossam-farouk/',
      email: 'hossam.farouk@example.com'
    }
  },
  {
    name: 'أحمد سرور',
    role: 'Cross Platform Developer',
    image: 'https://ui-avatars.com/api/?name=Ahmed+Sorour&background=3498DB&color=fff&size=400',
    bio: 'مطور تطبيقات موبايل يعمل على بناء تطبيقات عالية الجودة لأنظمة Android و iOS.',
    skills: ['Flutter', 'Dart', 'REST APIs', 'Firebase', 'State Management'],
    social: {
      github: 'https://github.com/ahmed-sorour',
      linkedin: 'https://www.linkedin.com/in/ahmed-sorour/',
      email: 'ahmed.sorour@example.com'
    }
  }
];

  stats = [
    { value: '6', label: 'أعضاء الفريق', icon: 'fas fa-users' },
    { value: '20+', label: 'سنوات خبرة مجمعة', icon: 'fas fa-briefcase' },
    { value: '10+', label: 'مشروع ناجح', icon: 'fas fa-project-diagram' },
    { value: '100%', label: 'التزام بالجودة', icon: 'fas fa-medal' }
  ];

  values = [
    {
      icon: 'fas fa-shield-alt',
      title: 'الأمان أولاً',
      description: 'نضع الأمان والخصوصية في صدارة أولوياتنا في كل قرار نتخذه'
    },
    {
      icon: 'fas fa-code-branch',
      title: 'مفتوح المصدر',
      description: 'نؤمن بالشفافية ونشارك كودنا مع المجتمع للمراجعة والتطوير'
    },
    {
      icon: 'fas fa-users',
      title: 'تركيز على المستخدم',
      description: 'نصمم منتجاتنا لتكون سهلة الاستخدام ومفيدة للجميع'
    },
    {
      icon: 'fas fa-lightbulb',
      title: 'الابتكار المستمر',
      description: 'نسعى دائماً لتطوير حلول جديدة ومبتكرة في مجال الأمن السيبراني'
    }
  ];
}
