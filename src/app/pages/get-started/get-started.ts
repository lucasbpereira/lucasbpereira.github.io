import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '../../components/title/title';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { iconoirAlarm, iconoirGraduationCap, iconoirChatBubbleCheck } from '@ng-icons/iconoir';

@Component({
  selector: 'app-get-started',
  imports: [Title, NgIconComponent, RouterLink],
  providers: [provideIcons({ iconoirAlarm, iconoirGraduationCap, iconoirChatBubbleCheck })],
  templateUrl: './get-started.html',
  styleUrl: './get-started.scss',
})
export class GetStarted {
  perfil = [
    {
      icon: "iconoirAlarm",
      tag: "Para recrutadores",
      title: "Vamos trabalhar juntos",
      desc: "Conheça minha experiência, stack completa e cases. Disponível para oportunidades full-stack.",
      cta: "Ver currículo",
      href: "/curriculum",
    },
    {
      icon: "iconoirChatBubbleCheck",
      tag: "Para clientes",
      title: "Solicite um orçamento",
      desc: "Sites, landing pages, sistemas web ou apps. Vamos conversar sobre o seu projeto.",
      cta: "Pedir orçamento",
      href: "/",
      fragment: "quote",
    },
    {
      icon: "iconoirGraduationCap",
      tag: "Para estudantes",
      title: "Aprenda a programar",
      desc: "Tutoriais, dicas e o caminho que percorri — do zero ao primeiro emprego em tech.",
      cta: "Ver tutoriais",
      href: "/blog",
    },
  ];
}
