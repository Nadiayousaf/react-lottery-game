import { useState } from "react";
import Ticket from "./TicketNum";
import "./lottery.css";
import { genTicket, sum } from "./helper";
 
export default function Lottery() {

    const [ticket, setTicket] = useState(genTicket(3));

    const isWinning = sum(ticket) === 15;

    function buyTicket() {
        setTicket(genTicket(3));
    }

    return (
        <div>
            <h1>Lottery Game</h1>

            <Ticket ticket={ticket} />

            <br />

            <button onClick={buyTicket}>
                Buy New Ticket
            </button>

            <h3>
                {isWinning ? "🎉 Congratulations! You Won!" : ""}
            </h3>
        </div>
    );
}