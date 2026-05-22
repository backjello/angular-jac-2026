import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Storage {

  protected readonly KEY = 'TASKS'

  load(): string[] {
    const rawData = localStorage.getItem(this.KEY)
    if (!rawData)
      return []

    const tasks = JSON.parse(rawData)
    return tasks
  }

  save(tasks: string[]) {
    const rawData = JSON.stringify(tasks)
    localStorage.setItem(this.KEY, rawData)
  }

}
