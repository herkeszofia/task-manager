from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import SessionLocal
from ..models import Task
from ..schemas import TaskCreate

router = APIRouter(prefix="/tasks", tags=["Tasks"])


def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


@router.get("/")
def get_tasks(db: Session = Depends(get_db)):

    return db.query(Task).all()


@router.post("/")
def create_task(task: TaskCreate, db: Session = Depends(get_db)):

    new_task = Task(
        title=task.title,
        description=task.description,
        status=task.status
    )

    db.add(new_task)

    db.commit()

    db.refresh(new_task)

    return new_task


@router.put("/{task_id}")
def update_task_status(
    task_id: int,
    task: dict,
    db: Session = Depends(get_db)
):

    existing_task = db.query(Task).filter(Task.id == task_id).first()

    existing_task.status = task["status"]

    db.commit()

    return {"message": "Task updated"}


@router.delete("/{task_id}")
def delete_task(task_id: int, db: Session = Depends(get_db)):

    task = db.query(Task).filter(Task.id == task_id).first()

    db.delete(task)

    db.commit()

    return {"message": "Task deleted"}