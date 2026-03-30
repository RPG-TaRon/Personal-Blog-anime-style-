const postForm = document.getElementById("post-form");
const postList = document.getElementById("post-list");
const postTitle = document.getElementById("post-title");
const postContent = document.getElementById("post-content");
let posts = JSON.parse(localStorage.getItem("posts")) || [];

function displayPosts() {
    postList.innerHTML = "";

    for (let i = 0; i < posts.length; i++) {
        const listItem = document.createElement("li");
        listItem.classList.add("post-item");
        listItem.innerHTML = '<h3>' + posts[i].title + '</h3><p>' + posts[i].content + '</p>';
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");
        deleteButton.addEventListener("click", () => {
            deletePost(i);
        });

        listItem.appendChild(deleteButton);
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.classList.add("edit-btn");
        editButton.addEventListener("click", () => {
            editPost(i);
        });
        listItem.appendChild(editButton);
        postList.appendChild(listItem);
    }
}

function deletePost(index) {
    posts.splice(index, 1);
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts();
}

function editPost(index) {
    postTitle.value = posts[index].title;
    postContent.value = posts[index].content;
    posts.splice(index, 1);
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts();
}

postForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = postTitle.value.trim();
    const content = postContent.value.trim();
    if (title === "" || content === "") {
        alert("Both title and content are required.");
        return;
    }
    const newPost = { title: title, content: content };
    posts.push(newPost);
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts();
    postTitle.value = "";
    postContent.value = "";
});

displayPosts();