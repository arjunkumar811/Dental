"use client";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { clinic } from "@/lib/clinic";
import { dateError, localDate, requestAppointment } from "@/lib/booking";

export function Booking({
  treatment,
  close,
}: {
  treatment?: string;
  close: () => void;
}) {
  const [state, setState] = useState<"idle" | "pending" | "done">("idle");
  const [error, setError] = useState("");
  const [summary, setSummary] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state !== "idle") return;
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) || "").trim();
    const request = {
      name: read("name"),
      email: read("email"),
      phone: read("phone"),
      treatment: read("treatment"),
      date: read("date"),
      time: read("time"),
    };
    const digits = request.phone.replace(/\D/g, "");
    const invalid = !request.name
      ? "Enter your full name."
      : digits.length < 7 ||
          digits.length > 15 ||
          !/^[+\d().\s-]+$/.test(request.phone)
        ? "Enter a phone number with 7 to 15 digits."
        : dateError(request.date);
    setError(invalid);
    if (invalid) return;
    setState("pending");
    try {
      await requestAppointment(request);
      setSummary(
        new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(
          new Date(request.date + "T12:00:00"),
        ) +
          " at " +
          request.time,
      );
      setState("done");
    } catch {
      setError("Please check your preferred date and time and try again.");
      setState("idle");
    }
  }
  if (state === "done")
    return (
      <div className="confirmation" role="status">
        <span className="symbol">
          <Check />
        </span>
        <p className="kicker">Demo confirmation</p>
        <h2 id="dialog-title">Request complete.</h2>
        <p>
          Your preferred visit was {summary}. This was a simulation. No
          appointment was booked or personal details sent.
        </p>
        <button className="button" onClick={close}>
          Done <Check size={16} />
        </button>
      </div>
    );
  return (
    <>
      <p className="kicker">Appointment request</p>
      <h2 id="dialog-title">Book your visit.</h2>
      <p className="modal-intro">
        Try the form with sample details. This simulation does not create a real
        appointment.
      </p>
      <form onSubmit={submit}>
        <fieldset disabled={state === "pending"} className="form-grid">
          <label>
            Full name
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="Alex Morgan"
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              placeholder="alex@example.com"
            />
          </label>
          <label>
            Phone number
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              required
              placeholder="(202) 555-0124"
            />
          </label>
          <label>
            Preferred treatment
            <select name="treatment" required defaultValue={treatment || ""}>
              <option value="" disabled>
                Select treatment
              </option>
              {clinic.services.map((s) => (
                <option key={s.id}>{s.name}</option>
              ))}
              <option>First visit / unsure</option>
            </select>
          </label>
          <label>
            Preferred date
            <input type="date" name="date" required min={localDate()} />
          </label>
          <label>
            Preferred time
            <select name="time" required defaultValue="">
              <option value="" disabled>
                Select time
              </option>
              {clinic.contact.times.map((time) => (
                <option key={time}>{time}</option>
              ))}
            </select>
          </label>
        </fieldset>
        <p className="form-note">
          {clinic.contact.hours[0].join(" · ")} (clinic local time)
        </p>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="button" disabled={state === "pending"}>
          {state === "pending" ? (
            <>
              Sending demo request <LoaderCircle className="spin" size={16} />
            </>
          ) : (
            <>
              Request appointment <ArrowUpRight size={17} />
            </>
          )}
        </button>
      </form>
    </>
  );
}
