import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '../../components/title/title';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { iconoirArrowRight, iconoirBookStack, iconoirClock } from '@ng-icons/iconoir';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [Title, NgIconComponent, RouterLink],
  providers: [provideIcons({ iconoirArrowRight, iconoirBookStack, iconoirClock })],
  templateUrl: './blog.html',
  styleUrl: './blog.scss'
})
export class Blog {
  posts = [
    {
      title: 'Do Zero ao Primeiro Emprego: Meu Caminho em Tech',
      excerpt: 'Descubra como migrei do Design Gráfico para a Ciência da Computação e consegui minha primeira oportunidade como Full Stack.',
      date: '10 Mai 2026',
      readTime: '5 min',
      category: 'Carreira'
    },
    {
      title: 'Micro Frontends com Angular: Guia Definitivo',
      excerpt: 'Aprenda a escalar sua arquitetura frontend dividindo aplicações monolíticas em módulos independentes com Module Federation.',
      date: '02 Mai 2026',
      readTime: '8 min',
      category: 'Angular'
    },
    {
      title: 'Spring Boot + JWT: Segurança na Prática',
      excerpt: 'Um passo a passo completo para implementar autenticação e autorização em suas APIs REST usando Spring Security.',
      date: '25 Abr 2026',
      readTime: '12 min',
      category: 'Backend'
    }
  ];
}
