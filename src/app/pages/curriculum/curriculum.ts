import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '../../components/title/title';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { iconoirMail, iconoirPhone, iconoirPin, iconoirLaptop, iconoirCode, iconoirDatabase, iconoirCloud, iconoirCheckCircle } from '@ng-icons/iconoir';

@Component({
  selector: 'app-curriculum',
  standalone: true,
  imports: [Title, NgIconComponent, RouterLink],
  providers: [provideIcons({ iconoirMail, iconoirPhone, iconoirPin, iconoirLaptop, iconoirCode, iconoirDatabase, iconoirCloud, iconoirCheckCircle })],
  templateUrl: './curriculum.html',
  styleUrl: './curriculum.scss'
})
export class Curriculum {
  image = 'https://i.ibb.co/3W6mB65/EU-2022.jpg';
  
  skills = [
    { category: 'Linguagens e Backend', items: 'Java (8-21), Spring Boot, Spring Security, Spring Data JPA, jCompany, REST APIs, JWT', icon: 'iconoirCode' },
    { category: 'Frontend', items: 'Angular (12-21), TypeScript, RxJS, Micro Frontend (Module Federation), Angular Libraries, JavaScript, HTML5, CSS3, SCSS, TailwindCSS', icon: 'iconoirLaptop' },
    { category: 'Bancos de Dados', items: 'Oracle, PostgreSQL, SQL Server, MySQL, MongoDB', icon: 'iconoirDatabase' },
    { category: 'DevOps, Cloud e Qualidade', items: 'Docker, Git, AWS (S3, EC2), JUnit, Mockito, SonarQube', icon: 'iconoirCloud' },
  ];

  experiences = [
    {
      company: 'Mestra Informática e Tecnologia',
      role: 'Desenvolvedor Full Stack Pleno I',
      period: 'Outubro de 2025 – Atual',
      highlights: [
        'Otimização de Performance: Redução do tempo de resposta de queries complexas e procedures.',
        'Solução de Problemas: Debugging e resolução de incidentes críticos em ambientes de alta disponibilidade.',
        'Padronização de Ambiente: Criação e manutenção de ambientes Docker para otimizar builds.',
      ]
    },
    {
      company: 'Mestra Informática e Tecnologia',
      role: 'Desenvolvedor Full Stack Júnior V',
      period: 'Junho de 2024 – Outubro de 2025',
      highlights: [
        'Garantia de Qualidade: Implementação de testes unitários e de integração com JUnit e Mockito.',
        'Gestão de Dados: Administração da persistência em Oracle, SQL Server e PostgreSQL.',
        'Documentação Técnica: Padronização de APIs utilizando Swagger.',
        'Segurança de Código: SonarQube para análise estática e correção de vulnerabilidades.',
      ]
    },
    {
      company: 'Mestra Informática e Tecnologia',
      role: 'Desenvolvedor Full Stack Júnior II',
      period: 'Setembro de 2023 – Junho de 2024',
      highlights: [
        'Desenvolvimento Java: Evolução de aplicações full stack utilizando Java 11+ e jCompany.',
        'Segurança de API: Camadas de autenticação e autorização via JWT e Spring Security.',
        'Arquitetura Frontend: Interfaces modulares com Angular 12+ (Micro Frontend/Module Federation).',
      ]
    },
    {
      company: 'Mestra Informática e Tecnologia',
      role: 'Estagiário em Desenvolvimento Full Stack',
      period: 'Setembro de 2021 – Setembro de 2023',
      highlights: [
        'Apoio ao Desenvolvimento: Colaboração no desenvolvimento de novas features.',
        'Integrações: Criação de endpoints REST com sistemas externos.',
        'Suporte a Sistemas Legados: Manutenção evolutiva em ASP Classic.',
      ]
    },
    {
      company: 'Evolves Design',
      role: 'Desenvolvedor Front-End Freelance',
      period: 'Março de 2019 – Setembro de 2021',
      highlights: [
        'Stack MERN: Desenvolvimento utilizando MongoDB, Express.js, React e Node.js.',
        'UI/UX Design: Protótipos no Figma e desenvolvimento de layouts modernos.',
      ]
    }
  ];

  education = [
    { course: 'Bacharelado em Ciência da Computação', school: 'Unesa', date: 'Concluído em Junho de 2025' },
    { course: 'Tecnólogo em Design Gráfico', school: 'Instituto Infnet', date: 'Concluído em Junho de 2018' },
  ];
}
