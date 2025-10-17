// Load posts from localStorage or initialize empty
let posts = JSON.parse(localStorage.getItem("posts")) || [];

// Function to render all posts
function renderPosts() {
  const postList = document.getElementById("post-list");
  postList.innerHTML = "";

  if (posts.length === 0) {
    postList.innerHTML = "<p>No posts yet. Be the first to share your experience!</p>";
    return;
  }

  posts.reverse().forEach((post, index) => {
    const postCard = document.createElement("div");
    postCard.classList.add("post-card");

    postCard.innerHTML = `
      <div class="post-header">
        <span class="post-author">${post.author}</span>
        <span class="post-time">${new Date(post.time).toLocaleString()}</span>
      </div>
      <div class="post-content">${post.content}</div>
      ${post.image ? `<img src="${post.image}" class="post-image" alt="post image">` : ""}
      <div class="post-actions">
        <button class="action-btn" onclick="likePost(${index})">👍 ${post.likes}</button>
        <button class="action-btn" onclick="toggleComments(${index})">💬 ${post.comments.length}</button>
        <button class="action-btn" onclick="sharePost(${index})">🔗 Share</button>
      </div>
      <div class="comment-section" id="comments-${index}" style="display:none;">
        <input type="text" id="comment-input-${index}" class="comment-input" placeholder="Write a comment..." onkeypress="handleComment(event, ${index})"/>
        ${post.comments.map(c => `<div class="comment">${c}</div>`).join("")}
      </div>
    `;
    postList.appendChild(postCard);
  });
}

// Like post
function likePost(index) {
  posts[index].likes++;
  savePosts();
  renderPosts();
}

// Comment
function handleComment(event, index) {
  if (event.key === "Enter") {
    const input = document.getElementById(`comment-input-${index}`);
    const comment = input.value.trim();
    if (comment) {
      posts[index].comments.push(comment);
      input.value = "";
      savePosts();
      renderPosts();
    }
  }
}

// Toggle comment visibility
function toggleComments(index) {
  const section = document.getElementById(`comments-${index}`);
  section.style.display = section.style.display === "none" ? "block" : "none";
}

// Share post (copy link)
function sharePost(index) {
  const link = `${window.location.href}?post=${index}`;
  navigator.clipboard.writeText(link);
  alert("Post link copied to clipboard!");
}

// Save posts to localStorage
function savePosts() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

// Initialize feed
renderPosts();
