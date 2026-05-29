import { Component, AfterViewInit } from '@angular/core';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { iconoirSend, iconoirMail, iconoirUser, iconoirMessageText } from '@ng-icons/iconoir';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-quote',
  standalone: true,
  imports: [NgIconComponent],
  providers: [provideIcons({ iconoirSend, iconoirMail, iconoirUser, iconoirMessageText })],
  templateUrl: './quote.html',
  styleUrl: './quote.scss'
})
export class Quote implements AfterViewInit {
  ngAfterViewInit() {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Animate the main card (opacity and scale grow with scrub)
    const card = document.querySelector('.quote-card');
    if (card) {
      gsap.fromTo(card,
        { opacity: 0, scale: 0.9, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: '.quote-section',
            start: 'top 95%',
            end: 'top 60%',
            scrub: 1
          }
        }
      );
    }

    // 2. Animate left column contents (headers and contact boxes sliding in)
    const infoElements = document.querySelector('.quote-info');
    if (infoElements) {
      gsap.fromTo(infoElements,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: '.quote-card',
            start: 'top 90%',
            end: 'top 55%',
            scrub: 1
          }
        }
      );
    }

    // 3. Animate right column form (form sliding in from right)
    const formContainer = document.querySelector('.quote-form-container');
    if (formContainer) {
      gsap.fromTo(formContainer,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: '.quote-card',
            start: 'top 90%',
            end: 'top 55%',
            scrub: 1
          }
        }
      );
    }
  }
}
