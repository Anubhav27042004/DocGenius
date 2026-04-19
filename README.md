<h1 align="center">🚀 DocGenius</h1>

<p align="center">
A full-stack AI-powered chatbot that allows users to upload PDFs and ask questions using Retrieval-Augmented Generation (RAG).
</p>

<hr>

<h2>✨ Features</h2>

<ul>
  <li>🔐 User Authentication (Register/Login)</li>
  <li>💬 Multi-chat support (like ChatGPT)</li>
  <li>📂 Upload PDF per chat</li>
  <li>🤖 AI Question Answering using LangChain + Groq</li>
  <li>🧠 FAISS Vector Database</li>
  <li>📜 Chat history sidebar</li>
  <li>⏳ Loader & Error handling</li>
</ul>

<hr>

<h2>🛠 Tech Stack</h2>

<ul>
  <li><b>Frontend:</b> HTML, CSS, JavaScript</li>
  <li><b>Backend:</b> FastAPI (Python)</li>
  <li><b>Database:</b> MySQL</li>
  <li><b>AI:</b> LangChain, Groq (LLaMA 3)</li>
  <li><b>Vector DB:</b> FAISS</li>
</ul>

<hr>

<h2>📁 Project Structure</h2>

<pre>
project/
│── backend/
│── frontend/
│── uploads/
│── vectorstores/
</pre>

<hr>

<h2>⚙️ Setup Instructions</h2>

<h3>1. Clone Repo</h3>

<pre>
git clone https://github.com/Anubhav27042004/DocGenius.git
cd Project Name
</pre>

<h3>2. Create Virtual Environment</h3>

<pre>
python -m venv venv
venv\Scripts\activate
</pre>

<h3>3. Install Dependencies</h3>

<pre>
pip install -r backend/req.txt
</pre>

<h3>4. Setup MySQL</h3>

<pre>
CREATE DATABASE Myproject;
USE  Myproject;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100),
    email VARCHAR(100),
    password VARCHAR(255)
);


CREATE TABLE chats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    title VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);



CREATE TABLE documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chat_id INT,
    file_path VARCHAR(255)
);


CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chat_id INT,
    role VARCHAR(50),
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
</pre>

<h3>5. Run Backend</h3>

<pre>
cd backend
uvicorn main:app --reload
</pre>

<h3>6. Open Frontend</h3>

<pre>
Open frontend/login.html in browser
</pre>

<hr>



<h2>🚧 Future Improvements</h2>

<ul>
  <li>🔐 JWT Authentication</li>
  <li>🌐 Deployment (AWS / Render)</li>
  <li>⚡ Streaming responses</li>
  <li>🎨 Improved UI (dark mode)</li>
  <li>More Document formates</li>
</ul>

<hr>

<h2>👨‍💻 Author</h2>

<p>
Anubhav jain<br>
</p>