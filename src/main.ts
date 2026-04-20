import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app'; // Ensure this matches 'AppComponent'

bootstrapApplication(AppComponent)
  .catch((err) => console.error(err));
