import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Task } from './task/task';
import { User } from "./user/user";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Task, FormsModule, User],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  tasks: string[] = []

  valore: string = "Ecco il testo della tua prima task!"

  salva() {

    if (!this.valore)
      return

    this.tasks.push(this.valore)

    // pulisco l'input
    this.valore = ''

    console.log("salva funziona")
  }

  clear() {
    this.tasks = []
    this.valore = "Riscrivi qualcosa..."
  }

  cancella(i: number) {
    this.tasks.splice(i, 1)
  }
}
