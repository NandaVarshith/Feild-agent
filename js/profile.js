// Fetch all posts
const posts = JSON.parse(localStorage.getItem("posts")) || [];

// Assume user name from last created post or prompt (no real auth yet)
let currentUser = localStorage.getItem("currentUser");

// If not set, ask for user name (for demo)
if (!currentUser) {
  currentUser = prompt("Enter your name to view your profile:");
  localStorage.setItem("currentUser", currentUser);
}

document.getElementById("profileName").innerText = currentUser;

// Filter user's posts
const userPosts = posts.filter((p) => p.author === currentUser);

// Stats
let totalLikes = userPosts.reduce((sum, p) => sum + p.likes, 0);
let totalComments = userPosts.reduce((sum, p) => sum + p.comments.length, 0);

document.getElementById("totalPosts").innerText = `Posts: ${userPosts.length}`;
document.getElementById("totalLikes").innerText = `Likes: ${totalLikes}`;
document.getElementById("totalComments").innerText = `Comments: ${totalComments}`;

// Render posts
const container = document.getElementById("userPosts");

if (userPosts.length === 0) {
  container.innerHTML = "<p>You haven't created any posts yet.</p>";
} else {
  userPosts.reverse().forEach((post) => {
    const div = document.createElement("div");
    div.classList.add("post-card");
    div.innerHTML = `
      <div class="post-content">${post.content}</div>
      ${post.image ? `<img src="${post.image}" class="post-image">` : ""}
      <div class="post-meta">❤️ ${post.likes} Likes · 💬 ${post.comments.length} Comments</div>
    `;
    container.appendChild(div);
  });
}
