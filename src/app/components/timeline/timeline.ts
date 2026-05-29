import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  NgxiIconoir,
  iconoirGamepad,
  iconoirGraduationCap,
  iconoirPalette,
  iconoirCode,
  iconoirTerminal,
  iconoirDatabase,
  iconoirCheckCircle,
  iconoirRocket
} from '@ngxi/iconoir';
import { TIMELINE_DATA } from './timeline-data';
import { Title } from '../title/title';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
}

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule, NgxiIconoir, Title],
  templateUrl: './timeline.html',
  styleUrl: './timeline.scss'
})
export class Timeline implements OnInit, AfterViewInit {
  timelineData: TimelineItem[] = [];

  private iconMap: Record<string, any> = {
    iconoirGamepad,
    iconoirGraduationCap,
    iconoirPalette,
    iconoirCode,
    iconoirTerminal,
    iconoirDatabase,
    iconoirCheckCircle,
    iconoirRocket
  };

  constructor() { }

  ngOnInit() {
    this.timelineData = TIMELINE_DATA;
  }

  ngAfterViewInit() {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Animate the vertical line to grow downwards as we scroll
    const line = document.querySelector('.timeline-line');
    if (line) {
      gsap.fromTo(line,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline',
            start: 'top 70%',
            end: 'bottom 80%',
            scrub: true
          }
        }
      );
    }

    // 2. Animate each timeline item (point and content)
    const items = document.querySelectorAll('.timeline-item');
    items.forEach((item) => {
      const point = item.querySelector('.timeline-point');
      const content = item.querySelector('.timeline-content');
      const isLeft = item.classList.contains('left');
      const xOffset = isLeft ? -50 : 50;

      // Animate the icon point with scrub
      if (point) {
        gsap.fromTo(point,
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 92%',
              end: 'top 65%',
              scrub: 1
            }
          }
        );
      }

      // Animate the description block sliding and growing in with scrub
      if (content) {
        gsap.fromTo(content,
          { opacity: 0, scale: 0.7, x: xOffset },
          {
            opacity: 1,
            scale: 1,
            x: 0,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              end: 'top 60%',
              scrub: 1
            }
          }
        );
      }
    });
  }

  getIcon(iconName: string): any {
    return this.iconMap[iconName] || iconoirTerminal;
  }
}
