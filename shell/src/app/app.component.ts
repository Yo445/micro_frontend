import { Component, ComponentRef, ViewChild, ViewContainerRef } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
@ViewChild('micro1', {read: ViewContainerRef ,static: true }) listContainer!: ViewContainerRef;

private listComponentRef: ComponentRef<any> | null = null;

}
