from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from database import SessionLocal, engine
import models
from auth import hash_password, verify_password
from schemas import UserRequest, QuestionRequest
from rag import process_pdf, load_vector
from langchain_groq import ChatGroq
import shutil
import os

models.Base.metadata.create_all(bind=engine)

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key="your api key here"
)

def get_db():
    return SessionLocal()

@app.post("/register")
def register(user: UserRequest):
    db = get_db()

    existing = db.query(models.User).filter_by(email=user.email).first()
    if existing:
        return {"error": "User already exists"}

    new_user = models.User(
        email=user.email,
        password=hash_password(user.password)
    )
    db.add(new_user)
    db.commit()

    return {"msg": "registered"}

@app.post("/login")
def login(user: UserRequest):
    db = get_db()

    db_user = db.query(models.User).filter_by(email=user.email).first()

    if not db_user or not verify_password(user.password, db_user.password):
        return {"error": "invalid credentials"}

    return {"user_id": db_user.id}

@app.post("/create-chat/{user_id}")
def create_chat(user_id: int):
    db = get_db()

    chat = models.Chat(user_id=user_id, title="New Chat")
    db.add(chat)
    db.commit()
    db.refresh(chat)

    return {"chat_id": chat.id}

@app.post("/upload/{chat_id}")
async def upload(chat_id: int, file: UploadFile = File(...)):
    os.makedirs("uploads", exist_ok=True)
    os.makedirs("vectorstores", exist_ok=True)

    file_path = f"uploads/{chat_id}_{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    process_pdf(file_path, chat_id)

    return {"msg": "uploaded successfully"}

@app.post("/ask/{chat_id}")
def ask(chat_id: int, req: QuestionRequest):

    if not os.path.exists(f"vectorstores/{chat_id}"):
        return {"error": "Upload PDF first"}

    vector = load_vector(chat_id)
    retriever = vector.as_retriever()

    docs = retriever.invoke(req.question)

    context = "\n".join([d.page_content for d in docs])

    prompt = f"""
    Answer ONLY from context.

    Question: {req.question}
    Context: {context}
    """

    response = llm.invoke(prompt)

    return {"answer": response.content}


@app.get("/get-chats/{user_id}")
def get_chats(user_id: int):
    db = get_db()
    chats = db.query(models.Chat).filter_by(user_id=user_id).all()

    return [{"id": c.id, "title": c.title} for c in chats]