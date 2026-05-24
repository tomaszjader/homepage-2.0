import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { NavbarSectionComponent } from '../navbar-section/navbar-section.component';
import { FooterSectionComponent } from '../footer-section/footer-section.component';

interface CourseModule {
  title: string;
  description: string;
  topics: string[];
}

@Component({
  selector: 'app-course-page',
  templateUrl: './course-page.component.html',
  styleUrls: ['./course-page.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule, NavbarSectionComponent, FooterSectionComponent]
})
export class CoursePageComponent implements OnInit {
  courseModules: CourseModule[] = [
    {
      title: 'Agenci AI',
      description: 'Jak projektować agentów, którzy planują kroki, korzystają z narzędzi i pracują na realnych danych.',
      topics: ['architektura agenta', 'pamięć i kontekst', 'guardrails']
    },
    {
      title: 'RAG w praktyce',
      description: 'Od dokumentów i chunkingu po wyszukiwanie semantyczne, reranking i odpowiedzi oparte na źródłach.',
      topics: ['embeddings', 'vector store', 'source of truth']
    },
    {
      title: 'Tools i function calling',
      description: 'Łączenie modeli z API, bazami danych i automatyzacjami bez zgadywania formatu odpowiedzi.',
      topics: ['schematy funkcji', 'walidacja', 'workflow']
    },
    {
      title: 'MCP',
      description: 'Jak budować i podpinać serwery MCP, żeby agent miał dostęp do plików, aplikacji i usług.',
      topics: ['resources', 'tools', 'integracje']
    }
  ];

  constructor(
    private titleService: Title,
    private metaService: Meta
  ) {}

  ngOnInit(): void {
    window.scrollTo(0, 0);

    this.titleService.setTitle('Kurs AI Agents | Tomasz Jąder');
    this.metaService.updateTag({
      name: 'description',
      content: 'Zapowiedź darmowego kursu o agentach AI, RAG, tools, MCP i function calling dla programistów oraz osób budujących automatyzacje AI. Lekcje będą pojawiać się tydzień po tygodniu.'
    });
  }
}
