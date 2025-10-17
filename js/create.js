document.getElementById("postForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const author = document.getElementById("author").value.trim();
  const content = document.getElementById("content").value.trim();
  const imageInput = document.getElementById("image");

  if (!author || !content) {
    alert("Please fill out all required fields!");
    return;
  }

  let imageBase64 = "";
  if (imageInput.files && imageInput.files[0]) {
    imageBase64 = await toBase64(imageInput.files[0]);
  }

  const newPost = {
    author,
    content,
    image: imageBase64,
    time: new Date().toISOString(),
    likes: 0,
    comments: [],
  };

  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.push(newPost);
  localStorage.setItem("posts", JSON.stringify(posts));

  alert("✅ Post created successfully!");
  window.location.href = "index.html";
});

// Convert image file to base64
function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
}
