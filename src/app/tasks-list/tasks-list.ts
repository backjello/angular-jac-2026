import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Storage } from '../storage';
import { Task } from '../task/task';

@Component({
  selector: 'app-tasks-list',
  imports: [Task, FormsModule],
  templateUrl: './tasks-list.html',
  styleUrl: './tasks-list.css',
})
export class TasksList {

  tasks: string[] = []

  valore: string = "Ecco il testo della tua prima task!"

  constructor(private storage: Storage) {
    this.carica()
  }

  salva() {
    this.storage.save(this.tasks)
  }

  carica() {
    this.tasks = this.storage.load()
  }

  aggiungi() {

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
