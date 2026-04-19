from langchain_community.vectorstores import FAISS
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from pypdf import PdfReader
import os

def process_pdf(file_path, chat_id):
    pdf = PdfReader(file_path)
    text = ""

    for page in pdf.pages:
        text += page.extract_text() or ""

    splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
    chunks = splitter.split_text(text)

    embeddings = HuggingFaceEmbeddings(model_name="BAAI/bge-small-en-v1.5")

    vectorstore = FAISS.from_texts(chunks, embeddings)

    path = f"vectorstores/{chat_id}"
    vectorstore.save_local(path)

def load_vector(chat_id):
    return FAISS.load_local(
        f"vectorstores/{chat_id}",
        HuggingFaceEmbeddings(model_name="BAAI/bge-small-en-v1.5"),
        allow_dangerous_deserialization=True
    )