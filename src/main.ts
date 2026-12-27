// Query selectors
const taskSearching = document.querySelector("#taskSearching") as HTMLInputElement;
const select = document.querySelector("#select") as HTMLSelectElement;
const addButton = document.querySelector(".addButton") as HTMLElement;
const selectContainer = document.querySelector("#selectContainer") as HTMLElement;
const allBtn = document.querySelector(".allBtn") as HTMLElement;
const activeBtn = document.querySelector(".activeBtn") as HTMLElement;
const completedBtn = document.querySelector(".completedBtn") as HTMLElement;
const allSpan = document.querySelector(".allSpan") as HTMLElement;
const activeSpan = document.querySelector(".activeSpan") as HTMLElement;
const completedSpan = document.querySelector(".completedSpan") as HTMLElement;
const body = document.querySelector("html") as HTMLElement
const themeButton = document.querySelector(".themeButton") as HTMLElement

// Types
type priority = "Low" | "Medium" | "High";

interface myTask {
  id: number;
  title: string;
  priority: priority;
  status: boolean;
}

// Read tasks from localStorage
let tasks: myTask[] = JSON.parse(localStorage.getItem("tasks") || "[]");

//  Update the counters
function updateCount(list: myTask[]) {
  let done = 0;
  for (const task of list) {
    if (task.status === true) {
      done = done + 1;
    }
  }
  allSpan.textContent = "(" + list.length + ")";
  activeSpan.textContent = "(" + (list.length - done) + ")";
  completedSpan.textContent = "(" + done + ")";
}

// Mark a task for it's done or not 
function doneTsk(
  p: myTask,
  checkbox: HTMLInputElement,
  title: HTMLElement,
): void {
  p.status = checkbox.checked;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  if (p.status === true) {
    title.style.textDecoration = "line-through";
  } else {
    title.style.textDecoration = "none";
  }
  updateCount(tasks);
}

// Show one task on the page
function showTask(task: myTask) : void {
  // Task box
  const container = document.createElement("section");
  container.className = "container";

  // Checkbox
  const inputTask = document.createElement("input");
  inputTask.type = "checkbox";
  inputTask.checked = task.status;

  // Title
  const title = document.createElement("p");
  title.textContent = task.title;

  // Priority label
  const valuePriority = document.createElement("span");
  valuePriority.textContent = task.priority;
  valuePriority.className = "valuePriority " + task.priority;

  // Edit button
  const editButton = document.createElement("button");
  editButton.className = "editButton";
  const editImage = document.createElement("img");
  editImage.src = "./icons/edit.svg";

  // Delete button
  const deleteButton = document.createElement("button");
  deleteButton.className = "deleteBtn";
  const deleteImage = document.createElement("img");
  deleteImage.src = "./icons/recycle-bin.svg";

  // appendChild
  editButton.appendChild(editImage);
  deleteButton.appendChild(deleteImage);
  container.appendChild(inputTask);
  container.appendChild(title);
  container.appendChild(valuePriority);
  container.appendChild(editButton);
  container.appendChild(deleteButton);
  selectContainer.appendChild(container);

  // Checkbox event
  doneTsk(task, inputTask, title);
  inputTask.addEventListener("change", () => {
    doneTsk(task, inputTask, title);
  });

  // Delete button
  deleteButton.addEventListener("click", () => {
    tasks = tasks.filter((item) => item.id !== task.id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    container.remove();
    updateCount(tasks);
  });

  // Edit button
  editButton.addEventListener("click", () => {
    const editContent = document.createElement("div");
    editContent.className = "editContent";

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = task.title;

    const editSave = document.createElement("button");
    editSave.textContent = "save";
    editSave.className = "save";

    const editCancel = document.createElement("button");
    editCancel.textContent = "cancel";
    editCancel.className = "cancel";

    editContent.appendChild(editInput);
    editContent.appendChild(editSave);
    editContent.appendChild(editCancel);
    container.appendChild(editContent);

    // Save the new title
    editSave.addEventListener("click", () => {
      if (editInput.value.trim() === "") {
        return;
      }
      task.title = editInput.value.trim();
      title.textContent = task.title;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      editContent.remove();
    });

    // Close without saving
    editCancel.addEventListener("click", () => {
      editContent.remove();
    });
  });
}
themeButton.addEventListener("click", ()=>{
  body.classList.toggle("darkblue")
})
// addBuuton (add new task)
addButton.addEventListener("click", () => {
  if (taskSearching.value.trim() === "") {
    return;
  }
  const task: myTask = {
    id: Date.now(),
    title: taskSearching.value.trim(),
    priority: select.value as priority,
    status: false,
  };
  tasks.push(task);
  showTask(task);
  taskSearching.value = "";
  localStorage.setItem("tasks", JSON.stringify(tasks));
});

allBtn.addEventListener("click", () => {
  allBtn.classList.add("active");
  activeBtn.classList.remove("active");
  completedBtn.classList.remove("active");

  selectContainer.innerHTML = "";
  for (const task of tasks) {
    showTask(task);
  }
});

activeBtn.addEventListener("click", () => { 
  activeBtn.classList.add("active");
  allBtn.classList.remove("active");
  completedBtn.classList.remove("active");

  selectContainer.innerHTML = "";
  for (const task of tasks) {
    if (task.status === false) {
      showTask(task);
    }
  }
});

completedBtn.addEventListener("click", () => {
  completedBtn.classList.add("active");
  allBtn.classList.remove("active");
  activeBtn.classList.remove("active");

  selectContainer.innerHTML = "";
  for (const task of tasks) {
    if (task.status === true) {
      showTask(task);
    }
  }
});

// Run when the page open
for (const task of tasks) {
  showTask(task);
}
updateCount(tasks);
