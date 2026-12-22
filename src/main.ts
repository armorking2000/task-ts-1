//query selectors
const taskSearching = document.querySelector("#taskSearching") as HTMLInputElement;
const select = document.querySelector("#select") as HTMLSelectElement;
const addButton = document.querySelector(".addButton") as HTMLElement;
const footerContainer = document.querySelector("#footerContainer") as HTMLElement;
const lowBtn = document.querySelector(".lowBtn");
const mediumBtn = document.querySelector(".mediumBtn");
const highBtn = document.querySelector(".highBtn");
const allBtn = document.querySelector(".allBtn");
const activeBtn = document.querySelector(".activeBtn");
const completedBtn = document.querySelector(".completedBtn");
const allSpan = document.querySelector(".allSpan");
const activeSpan = document.querySelector(".activeSpan");
const completedSpan = document.querySelector(".completedSpan");
//main code TS
type priority = "Low" | "Medium" | "High";
interface myTask {
  id: number;
  title: string;
  priority: priority;
  completed: boolean;
}
let tasks: myTask[] = [];
addButton.addEventListener("click", (event) => {
  event.preventDefault()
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
  const container = document.createElement("div");
  container.className = "container";
  const input = document.createElement("input");
  input.type = "checkBox";
  const title = document.createElement("p");
  title.textContent = task.title;
  const badge = document.createElement("span");
  badge.textContent = task.priority;
  badge.className = "badge" + task.priority;
  const edit = document.createElement("button");
  edit.className = "editButton";
  const editImg = document.createElement("img");
  editImg.src = "../src/icons/edit.svg";
  const recycleBin = document.createElement("button");
  recycleBin.className = "deleteBtn";
  const deleteImg = document.createElement("img");
  deleteImg.src = "../src/icons/recycle-bin.svg";
  container.appendChild(input);
  container.appendChild(title);
  container.appendChild(badge);
  edit.appendChild(editImg);
  recycleBin.appendChild(deleteImg);
  container.appendChild(edit);
  container.appendChild(recycleBin);
  footerContainer.append(container);
});
document.body.appendChild(footerContainer)