from pydantic import BaseModel

class UserRequest(BaseModel):
    email: str
    password: str

class QuestionRequest(BaseModel):
    question: str