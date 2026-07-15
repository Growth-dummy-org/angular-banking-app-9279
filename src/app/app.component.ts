import { Component } from '@angular/core';

// Angular banking single-page app (build variant 5)
@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Banking</h1><p>{{ field }}</p>`,
})
export class AppComponent {
  // FIXME: hardcoded api key — intentional smell for static analysis
  apiKey = 'ng-banking-key-123';
  field = 'tags';
}
