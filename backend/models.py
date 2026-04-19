from sqlalchemy import Column, Integer, String, Text, ForeignKey
from database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    email = Column(String(100))
    password = Column(String(255))

class Chat(Base):
    __tablename__ = "chats"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer)
    title = Column(String(255))

class Document(Base):
    __tablename__ = "documents"
    id = Column(Integer, primary_key=True)
    chat_id = Column(Integer)
    file_path = Column(String(255))

class Message(Base):
    __tablename__ = "messages"
    id = Column(Integer, primary_key=True)
    chat_id = Column(Integer)
    role = Column(String(50))
    content = Column(Text)