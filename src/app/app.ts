import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Task } from './task/task';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Task],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('test');

  tasks = ["task numero 1 di prova"]

  salva() {
    const testoRef = document.querySelector('input')
    const testo = testoRef?.value
    if (!testo)
      return

    const tasksAttuali = this.tasks

    tasksAttuali.push(testo)



    console.log("salva funziona")
  }
}
