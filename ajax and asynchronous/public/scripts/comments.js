const { response } = require("express");

const loadCommentBtn = document.getElementById("load-comments-btn");
const commentsSection = document.getElementById("comments");
const commentsFormElement = document.querySelector("#comments-form form");
const commentTitleInput = document.querySelector("#title");
const commentTextInput = document.querySelector("#text");

function createCommentsList(comments) {
  const commentsListElement = document.createElement("ol");
  for (const comment of comments) {
    const commentElement = document.createElement("li");
    commentElement.innerHTML = `
    <article class="comment-item">
        <h2>${comment.title}</h2>
        <p>${comment.text}</p>
    </article>
    `;
    commentsListElement.appendChild(commentElement);
  }
  return commentsListElement;
}

async function fetchComments() {
  try {
    const response = await fetch(
      `/posts/${loadCommentBtn.dataset.postid}/comments`,
    );

    if (!response.ok) {
      alert("Fetching comments failed!");
      return;
    }

    const data = await response.json();

    if (data && data.length != 0) {
      const commentsListElement = createCommentsList(data);
      commentsSection.innerHTML = "";
      commentsSection.appendChild(commentsListElement);
    } else {
      commentsSection.firstElementChild.textContent =
        "We could not find any comments!";
    }
  } catch (err) {
    alert("Getting comments failed");
  }
}

commentsFormElement.addEventListener("submit", async function (e) {
  e.preventDefault();
  const commentTitle = commentTitleInput.value;
  const commentText = commentTextInput.value;
  const postId = loadCommentBtn.dataset.postid;

  commentTitleInput.value = "";
  commentTextInput.value = "";

  const comment = {
    title: commentTitle,
    text: commentText,
  };

  // if fetch fails
  try {
    const response = await fetch(`/posts/${postId}/comments`, {
      method: "POST",
      body: JSON.stringify(comment),
      headers: {
        "Content-Type": "application/json",
      },
    });
    // if resposnse fails
    if (!response.ok) {
      alert("Could not send comment!");
      return;
    }
    fetchComments();
  } catch (error) {
    alert("Could not send request - maybe try again later!");
  }
});

loadCommentBtn.addEventListener("click", fetchComments);
