from fastapi import APIRouter

router = APIRouter()

tickets = []

@router.get("/")
def get_tickets():
    return tickets

@router.post("/")
def create_ticket(ticket: dict):
    tickets.append(ticket)
    return {
        "message": "Ticket created successfully",
        "ticket": ticket
    }