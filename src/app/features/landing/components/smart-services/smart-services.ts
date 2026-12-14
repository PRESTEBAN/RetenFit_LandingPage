import { DOCUMENT } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ServicesMock, SmartService } from '../../../../core/mocks/services.mock';

@Component({
  selector: 'app-smart-services',
  imports: [],
  templateUrl: './smart-services.html',
  styleUrl: './smart-services.css',
})
export class SmartServices {
  private readonly document = inject(DOCUMENT);

  protected readonly services: SmartService[] = ServicesMock.services;
  protected readonly selectedId = signal<string | null>(null);
  protected readonly selected = computed(
    () => this.services.find((service) => service.id === this.selectedId()) ?? null,
  );

  private readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton');
  private lastTrigger: HTMLElement | null = null;

  constructor() {
    effect(() => {
      this.document.body.style.overflow = this.selected() ? 'hidden' : '';
    });

    effect(() => {
      this.closeButton()?.nativeElement.focus();
    });
  }

  protected open(id: string, event: Event): void {
    this.lastTrigger = event.currentTarget as HTMLElement;
    this.selectedId.set(id);
  }

  @HostListener('document:keydown.escape')
  protected close(): void {
    if (!this.selectedId()) {
      return;
    }
    this.selectedId.set(null);
    this.lastTrigger?.focus();
  }
}