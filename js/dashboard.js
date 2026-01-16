const ADMIN_EMAIL = "elmaskinimohamed39@gmail.com"

// Auth

function handleGoogleLogin(response) {
  const token = response.credential
  const data = parseJwt(token)

  if (data.email !== ADMIN_EMAIL) {
    alert("Accès refusé")
    return
  }

  sessionStorage.setItem("google_token", token)
  sessionStorage.setItem("user_name", data.name)
  sessionStorage.setItem("user_email", data.email)
  initDashboard()
}

function parseJwt(token) {
  let base64Url = token.split(".")[1]
  let base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/")
  let jsonPayload = decodeURIComponent(atob(base64).split("").map(c =>
    "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)
  ).join(""))
  return JSON.parse(jsonPayload)
}

function checkAuth() {
  return sessionStorage.getItem("google_token")
}

function logout() {
  sessionStorage.clear()
  location.href = "index.html"
}

document.getElementById("logoutBtn").addEventListener("click", logout)

function initDashboard() {
  document.getElementById("loginBox").style.display = "none"
  document.getElementById("dashboardContent").style.display = "block"
  document.getElementById("userInfo").innerText =
    sessionStorage.getItem("user_name") + " (" +
    sessionStorage.getItem("user_email") + ")"
  loadData()
}

if (!checkAuth()) {
  document.getElementById("loginBox").style.display = "block"
  document.getElementById("dashboardContent").style.display = "none"
} else {
  initDashboard()
}

// Data

let posts = JSON.parse(localStorage.getItem("posts")) || []
let subs = JSON.parse(localStorage.getItem("subs")) || []

const titleInput = document.getElementById("titleInput")
const contentInput = document.getElementById("contentInput")
const imageInput = document.getElementById("imageInput")
const imagePreview = document.getElementById("imagePreview")
const addBtn = document.getElementById("addPostBtn")
const table = document.getElementById("postTable")
const subList = document.getElementById("subList")
const subCount = document.getElementById("subCount")

let postChart
let subChart

contentInput.addEventListener("input", () => {
  contentInput.style.height = "auto"
  contentInput.style.height = contentInput.scrollHeight + "px"
})

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = e => {
    imagePreview.src = e.target.result
    imagePreview.style.display = "block"
  }
  reader.readAsDataURL(file)
})

addBtn.addEventListener("click", () => {
  const t = titleInput.value
  const c = contentInput.value
  const img = imagePreview.src || ""

  if (!t || !c) return

  posts.push({
    title: t,
    content: c,
    image: img,
    date: new Date().toISOString()
  })

  localStorage.setItem("posts", JSON.stringify(posts))
  renderPosts()

  titleInput.value = ""
  contentInput.value = ""
  imageInput.value = ""
  imagePreview.style.display = "none"
})

function renderPosts() {
  table.innerHTML = ""
  posts.forEach((p, i) => {
    table.innerHTML +=
      "<tr><td>" + p.title +
      "</td><td><button onclick='deletePost(" + i + ")'>Supprimer</button></td></tr>"
  })
  updateCharts()
}

function deletePost(i) {
  posts.splice(i, 1)
  localStorage.setItem("posts", JSON.stringify(posts))
  renderPosts()
}

function renderSubs() {
  subList.innerHTML = ""
  subs.forEach(s => subList.innerHTML += "<li>" + s + "</li>")
  subCount.innerText = subs.length
  updateCharts()
}

function updateCharts() {
  if (postChart) postChart.destroy()
  if (subChart) subChart.destroy()

  postChart = new Chart(document.getElementById("postChart"), {
    type: "bar",
    data: { labels: ["Articles"], datasets: [{ data: [posts.length] }] }
  })

  subChart = new Chart(document.getElementById("subChart"), {
    type: "bar",
    data: { labels: ["Abonnés"], datasets: [{ data: [subs.length] }] }
  })
}

function loadData() {
  renderPosts()
  renderSubs()
}
