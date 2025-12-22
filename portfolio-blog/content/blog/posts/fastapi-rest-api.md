---
title: "Building RESTful APIs with Python and FastAPI"
date: 2024-11-28
draft: false
description: "Learn how to build high-performance REST APIs using FastAPI, Python's modern async web framework"
categories: ["Backend Development", "Python"]
tags: ["Python", "FastAPI", "REST API", "Async", "Web Development"]
image: "/images/blog/fastapi.jpg"
---

FastAPI has quickly become my favorite framework for building REST APIs in Python. It combines the ease of use of Flask with the performance of async Python and automatic API documentation.

## What is FastAPI?

FastAPI is a modern, high-performance web framework for building APIs with Python 3.7+ based on standard Python type hints. It's built on top of Starlette for async support and Pydantic for data validation.

### Key Features

- **Fast Performance** - On par with NodeJS and Go
- **Type Safety** - Leverages Python type hints
- **Auto Documentation** - Automatic OpenAPI/Swagger docs
- **Async Support** - Full async/await support
- **Data Validation** - Powered by Pydantic

## Quick Start

Install FastAPI and an ASGI server:

```bash
pip install fastapi uvicorn[standard]
```

Create your first API in `main.py`:

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
async def root():
    return {"message": "Hello World"}

@app.get("/items/{item_id}")
async def read_item(item_id: int, q: str = None):
    return {"item_id": item_id, "q": q}
```

Run the server:

```bash
uvicorn main:app --reload
```

Visit `http://localhost:8000/docs` for automatic interactive API documentation!

## Building a Real API

Let's build a simple Todo API with CRUD operations:

```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="Todo API", version="1.0.0")

# Pydantic model for data validation
class Todo(BaseModel):
    id: Optional[int] = None
    title: str
    description: Optional[str] = None
    completed: bool = False

# In-memory database
todos: List[Todo] = []
next_id = 1

@app.post("/todos", response_model=Todo, status_code=201)
async def create_todo(todo: Todo):
    global next_id
    todo.id = next_id
    next_id += 1
    todos.append(todo)
    return todo

@app.get("/todos", response_model=List[Todo])
async def list_todos():
    return todos

@app.get("/todos/{todo_id}", response_model=Todo)
async def get_todo(todo_id: int):
    for todo in todos:
        if todo.id == todo_id:
            return todo
    raise HTTPException(status_code=404, detail="Todo not found")

@app.put("/todos/{todo_id}", response_model=Todo)
async def update_todo(todo_id: int, updated: Todo):
    for idx, todo in enumerate(todos):
        if todo.id == todo_id:
            updated.id = todo_id
            todos[idx] = updated
            return updated
    raise HTTPException(status_code=404, detail="Todo not found")

@app.delete("/todos/{todo_id}", status_code=204)
async def delete_todo(todo_id: int):
    for idx, todo in enumerate(todos):
        if todo.id == todo_id:
            todos.pop(idx)
            return
    raise HTTPException(status_code=404, detail="Todo not found")
```

## Database Integration

For production, integrate with a real database using SQLAlchemy:

```python
from sqlalchemy import create_engine, Column, Integer, String, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "sqlite:///./todos.db"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

class TodoDB(Base):
    __tablename__ = "todos"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(String, nullable=True)
    completed = Column(Boolean, default=False)

Base.metadata.create_all(bind=engine)
```

## Testing Your API

FastAPI makes testing easy with TestClient:

```python
from fastapi.testclient import TestClient

client = TestClient(app)

def test_create_todo():
    response = client.post(
        "/todos",
        json={"title": "Test Todo", "completed": False}
    )
    assert response.status_code == 201
    assert response.json()["title"] == "Test Todo"

def test_list_todos():
    response = client.get("/todos")
    assert response.status_code == 200
    assert isinstance(response.json(), list)
```

## Best Practices

1. **Use Pydantic Models** - Always validate input/output data
2. **Dependency Injection** - Leverage FastAPI's DI system
3. **Background Tasks** - Use for non-blocking operations
4. **Error Handling** - Return appropriate HTTP status codes
5. **Security** - Implement OAuth2/JWT authentication

## Deployment

Deploy to production with Docker:

```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Conclusion

FastAPI is a game-changer for Python API development. Its combination of speed, developer experience, and automatic documentation makes it perfect for modern microservices.

Try it on your next project - you won't look back!
