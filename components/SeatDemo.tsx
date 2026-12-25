"use client";

import { useEffect, useRef, useState } from "react";

type Person = "first" | "second";

/** Shows the rule in Kursplassen: the course is locked while seats are counted, so only one person wins. */
export default function SeatDemo() {
  const [winner, setWinner] = useState<Person>("first");
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const book = () => {
    clearTimeout(timer.current);
    setBusy(true);
    timer.current = setTimeout(() => {
      setWinner(Math.random() < 0.5 ? "first" : "second");
      setBusy(false);
    }, 1100);
  };

  const status = busy ? "Course locked while the seats are counted." : `Full. The ${winner} person got the last seat.`;

  return (
    <div className="seat-demo">
      <div className="seats">
        <div className="seat-row" role="img" aria-label="Twelve seats in the course">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} className={i < 11 ? undefined : busy ? "seat-free" : "seat-won"} />
          ))}
        </div>
        <p aria-live="polite">{status}</p>
      </div>
      <div className="people">
        {(["first", "second"] as const).map((person) => {
          const won = !busy && winner === person;
          return (
            <div key={person} className={`person ${won ? "is-winner" : ""}`}>
              <span>{person === "first" ? "First person" : "Second person"}</span>
              <div>
                <strong>{busy ? "Booking" : won ? "Gets the seat" : "Course is full"}</strong>
                <small>{busy ? "Waiting for an answer" : won ? "201 Created" : "409 Conflict"}</small>
              </div>
            </div>
          );
        })}
      </div>
      <div className="actions">
        <button type="button" className="button button-mint" onClick={book}>
          Book both at once
        </button>
        <a className="text-link" href="https://github.com/AbdullaAlHarun/Kursplassen">
          View the code
        </a>
      </div>
    </div>
  );
}
