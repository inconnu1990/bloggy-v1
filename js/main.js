let posts = JSON.parse(localStorage.getItem("posts")) || []

function renderLatest() {
  const box = document.getElementById("latestList")
  if (!box) return
  box.innerHTML = ""

  posts.slice(-3).reverse().forEach((p, i) => {
    const index = posts.length - 1 - i
    box.innerHTML += `
      <article data-id="${index}" class="postItem">
        <h3>${p.title}</h3>
        ${p.image ? `<img src="${p.image}" style="max-width:200px;">` : ""}
        <p>${p.content.slice(0,120)}...</p>
      </article>
    `
  })
  addClickEvents()
}

function renderBlog() {
  const box = document.getElementById("blogList")
  if (!box) return
  box.innerHTML = ""

  posts.forEach((p, i) => {
    box.innerHTML += `
      <article data-id="${i}" class="postItem">
        <h3>${p.title}</h3>
        ${p.image ? `<img src="${p.image}" style="max-width:250px;">` : ""}
        <p>${p.content.slice(0,200)}...</p>
      </article>
    `
  })
  addClickEvents()
}

function addClickEvents() {
  document.querySelectorAll(".postItem").forEach(el => {
    el.addEventListener("click", () => {
      const id = el.getAttribute("data-id")
      window.location.href = "post.html?id=" + id
    })
  })
}

renderLatest()
renderBlog()
