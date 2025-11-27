import { Directive, ElementRef, Input, OnInit, OnDestroy } from '@angular/core';
  
  @Directive({
    selector: '[appScrollAnimation]',
    standalone: true
  })
  export class ScrollAnimationDirective implements OnInit, OnDestroy {
    @Input() animationClass: string = 'fade-in-up';
    private observer?: IntersectionObserver;
  
    constructor(private el: ElementRef) {}
  
    ngOnInit() {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              this.el.nativeElement.classList.add(this.animationClass);
            }
          });
        },
        { threshold: 0.2 }
      );
  
      this.observer.observe(this.el.nativeElement);
    }
  
    ngOnDestroy() {
      if (this.observer) {
        this.observer.disconnect();
      }
    }
  }
  