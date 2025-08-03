import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { nanoid } from 'nanoid';
import { renderTasks } from './render-tasks';
import { getFromLocalStorage } from './local-storage-api';
import { STORAGE_KEYS } from './constants';


let tasks = getFromLocalStorage(STORAGE_KEYS.TASKS) || [];

export function onTaskFormSubmit(e) {
  e.preventDefault();

  const { taskName, taskDescription } = e.target.elements;
  const taskNameValue = taskName.value.trim();
  const taskDescriptionValue = taskDescription.value.trim();

  if (!taskNameValue || !taskDescriptionValue) {
    iiziToast.error({
      title: '❌',
      message: `Fill input`,
      position: 'topRight',
    });
    return;
  }

  const task = {
    taskId: nanoid(),
    taskName: taskNameValue,
    taskDescription: taskDescriptionValue,
  };

  tasks.push(task);

  e.target.reset();
  renderTasks(tasks);
}

export function onDeleteTask(e) {
    if(e.target.nodeName !== "BUTTON") {
        return;
    }

    const taskId = e.target.dataset.id;
    tasks = tasks.filter(task => task.taskId !== taskId);
    renderTasks(tasks);
}
