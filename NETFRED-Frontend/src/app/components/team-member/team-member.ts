import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio?: string;
  skills?: string[];
  social?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

@Component({
  selector: 'app-team-member',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team-member.html',
  styleUrls: ['./team-member.scss']
})
export class TeamMemberComponent {
  @Input() member!: TeamMember;
  @Input() index: number = 0;

  getSocialIcon(platform: string): string {
    const icons: { [key: string]: string } = {
      github: 'fab fa-github',
      linkedin: 'fab fa-linkedin',
      twitter: 'fab fa-twitter',
      email: 'fas fa-envelope'
    };
    return icons[platform] || 'fas fa-link';
  }

  getSocialLink(platform: string, value: string): string {
    if (platform === 'email') {
      return `mailto:${value}`;
    }
    return value;
  }
}