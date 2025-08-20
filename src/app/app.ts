import { Component, signal } from '@angular/core';
import { ClipboardModule } from '@angular/cdk/clipboard';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('bootstrap-landing-page');
  iscopied = false;
  copy(){
    this.iscopied = true;
  }


}
