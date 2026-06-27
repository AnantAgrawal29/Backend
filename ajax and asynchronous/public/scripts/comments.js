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

loadCommentBtn.addEventListener("click", async function (e) {
  const response = await fetch(
    `/posts/${loadCommentBtn.dataset.postid}/comments`,
  );
  const data = await response.json();
  const commentsListElement = createCommentsList(data);
  commentsSection.innerHTML = "";
  commentsSection.appendChild(commentsListElement);
});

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

  await fetch(`/posts/${postId}/comments`, {
    method: "POST",
    body: JSON.stringify(comment),
    headers: {
      "Content-Type": "application/json",
    },
  });
});
