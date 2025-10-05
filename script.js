const themeToggle = document.getElementById("themeToggle");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const metaOutput = document.getElementById("metaOutput");
const livePreview = document.getElementById("livePreview");

// Load saved theme
document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.checked = true;
  }
});

// Toggle theme
themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// Generate meta tags
generateBtn.addEventListener("click", () => {
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const keywords = document.getElementById("keywords").value.trim();
  const author = document.getElementById("author").value.trim();

  if (!title || !description || !keywords || !author) {
    alert("⚠️ Please fill in all fields before generating meta tags!");
    return;
  }

  const metaTags = `
<meta name="title" content="${title}">
<meta name="description" content="${description}">
<meta name="keywords" content="${keywords}">
<meta name="author" content="${author}">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
  `.trim();

  metaOutput.textContent = metaTags;

  livePreview.innerHTML = `
&lt;head&gt;<br>
&nbsp;&nbsp;&lt;title&gt;${title}&lt;/title&gt;<br>
&nbsp;&nbsp;&lt;meta name="description" content="${description}"&gt;<br>
&nbsp;&nbsp;&lt;meta name="keywords" content="${keywords}"&gt;<br>
&nbsp;&nbsp;&lt;meta name="author" content="${author}"&gt;<br>
&nbsp;&nbsp;&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;<br>
&lt;/head&gt;
`;
});

// Copy to clipboard
copyBtn.addEventListener("click", () => {
  if (!metaOutput.textContent) return alert("No code to copy!");
  navigator.clipboard.writeText(metaOutput.textContent);
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy to Clipboard"), 1500);
});
