import { Component, AfterViewInit } from '@angular/core';
import { Title } from '../../components/title/title';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface StackList {
  title: string;
  stack: string[];
}

@Component({
  selector: 'app-skills',
  imports: [Title],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills implements AfterViewInit {
  protected readonly skillsData: StackList[] = [
    {
      title: "Design & Base",
      stack: ["HTML5", "CSS3", "Figma", "Illustrator", "Photoshop", "UI/UX"]
    },
    {
      title: "Front-end",
      stack: ["JavaScript", "TypeScript", "React", "Angular", "RxJS", "TailwindCSS"]
    },
    {
      title: "Back-end",
      stack: ["Java", "Spring Boot", "Node.js", "REST APIs", "SQL", "Git"]
    }
  ];

  ngAfterViewInit() {
    gsap.registerPlugin(ScrollTrigger);

    // Animate the title section
    gsap.fromTo('.skill-section .header-text',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.skill-section',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Animate the cards with a scrub grow/fade effect
    const cards = document.querySelectorAll('.skill-section .card');
    cards.forEach((card) => {
      gsap.fromTo(card,
        { opacity: 0, scale: 0.8, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 95%',
            end: 'top 65%',
            scrub: 1
          }
        }
      );
    });
  }
}
