export const url = "https://dummyjson.com/posts";
export function SaveUrl(posts) {
    localStorage.setItem("saved", JSON.stringify(posts));
}
export function LoadUrl() {
    try {
        const saved = localStorage.getItem("saved");
        if (saved === null) {
            return [];
        }
        return JSON.parse(saved);
    }
    catch {
        return [];
    }
}
