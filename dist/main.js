import { url, SaveUrl, LoadUrl } from "./storage.js";
const getBtn = document.querySelector("#getBtn");
const containerEl = document.createElement("div");
containerEl.className = "posts";
document.body.appendChild(containerEl);
async function getJSON() {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("HTTP " + response.status);
    }
    return await response.json();
}
function displayJSON() {
    containerEl.innerHTML = "";
    data.forEach((post) => {
        const el = document.createElement("div");
        el.className = "card";
        const elId = document.createElement("span");
        elId.className = "id";
        elId.textContent = "#" + post.id;
        const elTitle = document.createElement("h3");
        elTitle.textContent = post.title;
        const elBody = document.createElement("p");
        elBody.textContent = post.body;
        const elTags = document.createElement("div");
        elTags.className = "tags";
        post.tags.forEach((tag) => {
            const elTag = document.createElement("span");
            elTag.className = "tag";
            elTag.textContent = tag;
            elTags.appendChild(elTag);
        });
        const elInfo = document.createElement("div");
        elInfo.className = "info";
        elInfo.textContent =
            "👍 " + post.reactions.likes +
                "  👎 " + post.reactions.dislikes +
                "  👁 " + post.views;
        el.appendChild(elId);
        el.appendChild(elTitle);
        el.appendChild(elBody);
        el.appendChild(elTags);
        el.appendChild(elInfo);
        containerEl.appendChild(el);
    });
}
let data = LoadUrl();
if (getBtn) {
    getBtn.addEventListener("click", () => {
        if (data.length > 0) {
            displayJSON();
        }
        else {
            getJSON().then((value) => {
                data = value.posts;
                SaveUrl(data);
                displayJSON();
            });
        }
    });
}
