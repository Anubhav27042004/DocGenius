// let user_id = localStorage.getItem("user_id");
// let chat_id = null;

// async function register() {
//     let email = document.getElementById("email").value;
//     let password = document.getElementById("password").value;

//     let res = await fetch("http://localhost:8000/register", {
//         method: "POST",
//         headers: {"Content-Type": "application/json"},
//         body: JSON.stringify({email, password})
//     });

//     alert("Registered!");
//     window.location.href = "login.html";
// }

// async function login() {
//     let email = document.getElementById("email").value;
//     let password = document.getElementById("password").value;

//     let res = await fetch("http://localhost:8000/login", {
//         method: "POST",
//         headers: {"Content-Type": "application/json"},
//         body: JSON.stringify({email, password})
//     });

//     let data = await res.json();

//     if (data.user_id) {
//         localStorage.setItem("user_id", data.user_id);
//         window.location.href = "chat.html";
//     } else {
//         alert("Login failed");
//     }
// }

// async function newChat() {
//     let res = await fetch(`http://localhost:8000/create-chat/${user_id}`, {
//         method: "POST"
//     });

//     let data = await res.json();
//     chat_id = data.chat_id;

//     alert("New chat created");
// }

// async function upload() {
//     let file = document.getElementById("pdf").files[0];

//     let form = new FormData();
//     form.append("file", file);

//     await fetch(`http://localhost:8000/upload/${chat_id}`, {
//         method: "POST",
//         body: form
//     });

//     alert("Uploaded!");
// }

// async function ask() {
//     let question = document.getElementById("question").value;

//     let res = await fetch(`http://localhost:8000/ask/${chat_id}`, {
//         method: "POST",
//         headers: {"Content-Type": "application/json"},
//         body: JSON.stringify({question})
//     });

//     let data = await res.json();

//     document.getElementById("chatBox").innerHTML += `<p>${data.answer}</p>`;
// }


let user_id = localStorage.getItem("user_id");
let chat_id = null;
let loading = false;

// ================= AUTH =================

async function register() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let res = await fetch("http://localhost:8000/register", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email, password})
    });

    alert("Registered!");
    window.location.href = "login.html";
}

async function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let res = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email, password})
    });

    let data = await res.json();

    if (data.user_id) {
        localStorage.setItem("user_id", data.user_id);
        window.location.href = "chat.html";
    } else {
        alert("Login failed");
    }
}

// ================= UI =================

function addMessage(text, type) {
    let box = document.getElementById("chatBox");

    let div = document.createElement("div");
    div.classList.add("message", type);
    div.innerText = text;

    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function showLoader() {
    let box = document.getElementById("chatBox");

    let div = document.createElement("div");
    div.id = "loader";
    div.classList.add("loader");
    div.innerText = "AI is typing...";

    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function removeLoader() {
    let loader = document.getElementById("loader");
    if (loader) loader.remove();
}

// ================= CHAT =================

async function newChat() {
    let res = await fetch(`http://localhost:8000/create-chat/${user_id}`, {
        method: "POST"
    });

    let data = await res.json();
    chat_id = data.chat_id;

    document.getElementById("chatBox").innerHTML = "";
}

// async function upload() {
//     if (!chat_id) {
//         alert("Create chat first!");
//         return;
//     }

//     let file = document.getElementById("pdf").files[0];

//     if (!file) {
//         alert("Select PDF first!");
//         return;
//     }

//     let form = new FormData();
//     form.append("file", file);

//     try {
//         let res = await fetch(`http://localhost:8000/upload/${chat_id}`, {
//             method: "POST",
//             body: form
//         });

//         let data = await res.json();

//         if (data.error) {
//             alert(data.error);
//         } else {
//             alert("PDF uploaded!");
//         }
//     } catch (err) {
//         alert("Upload failed!");
//     }
// }

async function upload() {
    if (!chat_id) {
        alert("Create chat first!");
        return;
    }

    let file = document.getElementById("pdf").files[0];

    if (!file) {
        alert("Select PDF first!");
        return;
    }

    // show loader
    addMessage("📄 Uploading and processing document...", "bot");

    let form = new FormData();
    form.append("file", file);

    try {
        let res = await fetch(`http://localhost:8000/upload/${chat_id}`, {
            method: "POST",
            body: form
        });

        let data = await res.json();

        if (data.error) {
            addMessage("❌ " + data.error, "bot");
        } else {
            addMessage("✅ Document ready! You can now ask questions.", "bot");
        }

    } catch (err) {
        addMessage("❌ Upload failed!", "bot");
    }
}

async function ask() {
    if (loading) return;

    if (!chat_id) {
        alert("Create chat first!");
        return;
    }

    let question = document.getElementById("question").value;

    if (!question) return;

    addMessage(question, "user");

    document.getElementById("question").value = "";

    showLoader();
    loading = true;

    try {
        let res = await fetch(`http://localhost:8000/ask/${chat_id}`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({question})
        });

        let data = await res.json();

        removeLoader();

        if (data.error) {
            addMessage("❌ " + data.error, "bot");
        } else {
            addMessage(data.answer, "bot");
        }

    } catch (err) {
        removeLoader();
        addMessage("❌ Server error", "bot");
    }

    loading = false;
}


async function loadChats() {
    let res = await fetch(`http://localhost:8000/get-chats/${user_id}`);
    let chats = await res.json();

    let list = document.getElementById("chatList");
    list.innerHTML = "";

    chats.forEach(chat => {
        let div = document.createElement("div");
        div.innerText = "Chat " + chat.id;

        div.onclick = () => openChat(chat.id);

        list.appendChild(div);
    });
}


function openChat(id) {
    chat_id = id;
    document.getElementById("chatBox").innerHTML = "";

    addMessage("📂 Chat loaded. Ask your question.", "bot");
}

async function newChat() {
    let res = await fetch(`http://localhost:8000/create-chat/${user_id}`, {
        method: "POST"
    });

    let data = await res.json();
    chat_id = data.chat_id;

    document.getElementById("chatBox").innerHTML = "";

    loadChats(); // refresh sidebar
}

window.onload = () => {
    loadChats();
};