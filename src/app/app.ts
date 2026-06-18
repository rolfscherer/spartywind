import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HlmSidebarService, HlmSidebarWrapper } from '@spartan-ng/helm/sidebar';
import { LayoutService } from './layout.service';
import { NgScrollbar } from 'ngx-scrollbar';

@Component({
  selector: 'app-layout', // Changed selector to avoid conflict if app-root is used elsewhere
  standalone: true,
  imports: [
    RouterOutlet,
    SidebarComponent,
    HeaderComponent,
    FooterComponent,
    HlmSidebarWrapper,
    NgScrollbar,
  ],
  templateUrl: './app.html',
})
export class App {
  protected readonly sidebarService = inject(HlmSidebarService);
  protected readonly layoutService = inject(LayoutService);
}
