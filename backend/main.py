from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session
from textblob import TextBlob
from database import SessionLocal, engine
from models import Base, Ticket as TicketModel

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Ticket(BaseModel):
    employee_id: int
    ticket_text: str
    priority: str
    status: str


class StatusUpdate(BaseModel):
    status: str


@app.get("/")
def home():
    return {"message": "AI Ticket Analytics API Running"}


@app.get("/tickets/")
def get_tickets():
    db: Session = SessionLocal()

    tickets = db.query(TicketModel).all()

    result = []

    for ticket in tickets:
        result.append({
            "id": ticket.id,
            "employee_id": ticket.employee_id,
            "ticket_text": ticket.ticket_text,
            "priority": ticket.priority,
            "status": ticket.status
        })

    db.close()
    return result


@app.post("/tickets/")
def create_ticket(ticket: Ticket):
    db: Session = SessionLocal()

    new_ticket = TicketModel(
        employee_id=ticket.employee_id,
        ticket_text=ticket.ticket_text,
        priority=ticket.priority,
        status=ticket.status
    )

    db.add(new_ticket)
    db.commit()
    db.refresh(new_ticket)

    response = {
        "message": "Ticket created successfully",
        "ticket": {
            "id": new_ticket.id,
            "employee_id": new_ticket.employee_id,
            "ticket_text": new_ticket.ticket_text,
            "priority": new_ticket.priority,
            "status": new_ticket.status
        }
    }

    db.close()
    return response


@app.put("/tickets/{ticket_id}")
def update_ticket(ticket_id: int, status_update: StatusUpdate):
    db = SessionLocal()

    ticket = db.query(TicketModel).filter(
        TicketModel.id == ticket_id
    ).first()

    if not ticket:
        db.close()
        return {"message": "Ticket not found"}

    ticket.status = status_update.status

    db.commit()
    db.refresh(ticket)

    response = {
        "message": "Ticket updated successfully",
        "ticket": {
            "id": ticket.id,
            "employee_id": ticket.employee_id,
            "ticket_text": ticket.ticket_text,
            "priority": ticket.priority,
            "status": ticket.status
        }
    }

    db.close()
    return response

@app.post("/classify")
def classify_ticket(ticket: Ticket):

    sentiment = TextBlob(ticket.ticket_text).sentiment.polarity

    if sentiment > 0:
        sentiment_label = "Positive"
    elif sentiment < 0:
        sentiment_label = "Negative"
    else:
        sentiment_label = "Neutral"

    if "vpn" in ticket.ticket_text.lower():
        category = "Network Issue"
    elif "email" in ticket.ticket_text.lower():
        category = "Email Issue"
    else:
        category = "General Issue"

    return {
        "category": category,
        "sentiment": sentiment_label,
        "sentiment_score": sentiment
    }

@app.delete("/tickets/{ticket_id}")
def delete_ticket(ticket_id: int):
    db = SessionLocal()

    ticket = db.query(TicketModel).filter(
        TicketModel.id == ticket_id
    ).first()

    if not ticket:
        db.close()
        return {"message": "Ticket not found"}

    db.delete(ticket)
    db.commit()
    db.close()

    return {"message": "Ticket deleted successfully"}


@app.get("/analytics")
def analytics():
    db = SessionLocal()

    total = db.query(TicketModel).count()

    open_tickets = db.query(TicketModel).filter(
        TicketModel.status == "Open"
    ).count()

    resolved_tickets = db.query(TicketModel).filter(
        TicketModel.status == "Resolved"
    ).count()

    high_priority = db.query(TicketModel).filter(
        TicketModel.priority == "High"
    ).count()

    db.close()

    return {
        "total": total,
        "open": open_tickets,
        "resolved": resolved_tickets,
        "high_priority": high_priority
    }