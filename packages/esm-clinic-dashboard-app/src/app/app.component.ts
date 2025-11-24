import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { singleSpaPropsSubject } from '../single-spa-props';

@Component({
  selector: 'my-app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'esm-clinic-dashboard';
  view?: string;

  private subscription?: Subscription;
  private destroyed = false;

  constructor(private readonly cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.subscription = singleSpaPropsSubject.subscribe({
      next: (props) => {
        this.view = props?.view;
        if (!this.destroyed) {
          this.cdr.detectChanges();
        }
      },
    });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.subscription?.unsubscribe();
  }
}
