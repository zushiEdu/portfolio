import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { ProjectCard } from '../project-card/project-card';
import type { Project } from '../../models/project.interface';

const ROWS_PER_PAGE = 4;
const FIRST_PAGE_ROWS = 2;

function toRows(projects: Project[]): Project[][] {
  const rows: Project[][] = [];
  for (let i = 0; i < projects.length; i += 2) {
    rows.push(projects.slice(i, i + 2));
  }
  return rows;
}

@Component({
  selector: 'app-home',
  imports: [ProjectCard, NgTemplateOutlet],
  templateUrl: './home.html',
  styles: `
    .projects-grid {
      display: flex;
      flex-direction: column;
      gap: 1em;
    }

    .projects-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1em;
    }

    .projects-cell {
      display: flex;
    }
  `,
})
export class Home implements OnInit {
  private dataService = inject(DataService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  featured = signal<Project[]>([]);
  projects = signal<Project[]>([]);
  currentPage = signal(1);

  featuredRows = computed(() => toRows(this.featured()));

  rows = computed(() => {
    const featuredTitles = new Set(this.featured().map((p) => p.title));
    return toRows(this.projects().filter((p) => !featuredTitles.has(p.title)));
  });

  totalPages = computed(() => {
    const remaining = Math.max(0, this.rows().length - FIRST_PAGE_ROWS);
    return 1 + Math.ceil(remaining / ROWS_PER_PAGE);
  });

  visibleRows = computed(() => {
    const page = this.currentPage();
    if (page === 1) {
      return this.rows().slice(0, FIRST_PAGE_ROWS);
    }
    const start = FIRST_PAGE_ROWS + (page - 2) * ROWS_PER_PAGE;
    return this.rows().slice(start, start + ROWS_PER_PAGE);
  });

  pageNumbers = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.currentPage.set(Number(params['page']) || 1);
    });

    this.dataService.getProjects().subscribe((projects) => {
      this.projects.set(projects);
    });

    this.dataService.getFeaturedProjects().subscribe((projects) => {
      this.featured.set(projects);
    });
  }

  goToPage(page: number): void {
    this.router.navigate([], {
      queryParams: { page: page === 1 ? null : page },
      queryParamsHandling: 'merge',
    });
    window.scrollTo(0, 0);
  }
}
