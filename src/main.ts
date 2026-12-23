//query selectors
const taskSearching = document.querySelector(
  "#taskSearching",
) as HTMLInputElement;
const select = document.querySelector("#select") as HTMLSelectElement;
const addButton = document.querySelector(".addButton") as HTMLElement;
const footerContainer = document.querySelector(
  "#footerContainer",
) as HTMLElement;

type priority = "Low" | "Medium" | "High";

interface myTask {
  id: number;
  title: string;
  priority: priority;
  completed: boolean;
}

let tasks: myTask[] = JSON.parse(localStorage.getItem("tasks") || "[]");

function showTask(task: myTask) {
  const container = document.createElement("div");
  container.className = "container";

  const input = document.createElement("input");
  input.type = "checkbox";

  const title = document.createElement("p");
  title.textContent = task.title;

  const badge = document.createElement("span");
  badge.textContent = task.priority;
  badge.className = "badge" + task.priority;

  const edit = document.createElement("button");
  edit.className = "editButton";
  const editImg = document.createElement("img");
  editImg.src = "./src/icons/edit.svg";

  const recycleBin = document.createElement("button");
  recycleBin.className = "deleteBtn";
  const deleteImg = document.createElement("img");
  deleteImg.src = "./src/icons/recycle-bin.svg";

  edit.appendChild(editImg);
  recycleBin.appendChild(deleteImg);
  container.appendChild(input);
  container.appendChild(title);
  container.appendChild(badge);
  container.appendChild(edit);
  container.appendChild(recycleBin);
  footerContainer.appendChild(container);

  recycleBin.addEventListener("click", () => {
    tasks = tasks.filter((item) => item.id !== task.id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    container.remove();
  });

  edit.addEventListener("click", () => {
    edit.hidden = true;

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = task.title;
    container.replaceChild(editInput, title);

    const editContent = document.createElement("div");
    editContent.className = "editContent";

    const editSave = document.createElement("button");
    editSave.className = "editSave";
    editSave.textContent = "save";

    const editCancel = document.createElement("button");
    editCancel.className = "editCancel";
    editCancel.textContent = "cancel";

    editContent.appendChild(editSave);
    editContent.appendChild(editCancel);
    container.appendChild(editContent);

    editSave.addEventListener("click", () => {
      if (editInput.value.trim() === "") {
        return;
      }
      task.title = editInput.value.trim();
      title.textContent = task.title;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      container.replaceChild(title, editInput);
      editContent.remove();
      edit.hidden = false;
    });

    editCancel.addEventListener("click", () => {
      container.replaceChild(title, editInput);
      editContent.remove();
      edit.hidden = false;
    });
  });
}

for (const task of tasks) {
  showTask(task);
}

addButton.addEventListener("click", () => {
  if (taskSearching.value.trim() === "") {
    return;
  }

  const task: myTask = {
    id: Date.now(),
    title: taskSearching.value.trim(),
    priority: select.value as priority,
    completed: false,
  };

  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  showTask(task);
  taskSearching.value = "";
});
