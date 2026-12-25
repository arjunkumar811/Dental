"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { clinic } from "@/lib/clinic";

const topics = [
  "Available treatments",
  "Opening hours",
  "First visit",
  "Insurance and payment",
  "Contact details",
  "Book a visit",
] as const;
type Topic = (typeof topics)[number];
function answer(topic: Topic) {
  switch (topic) {
    case "Available treatments":
      return clinic.faq[2][1];
    case "Opening hours":
      return (
        clinic.contact.hours.map((pair) => pair.join(" · ")).join(". ") + "."
      );
    case "First visit":
      return clinic.faq[1][1];
    case "Insurance and payment":
      return clinic.faq[3][1] + " " + clinic.faq[4][1];
    case "Contact details":
      return (
        "Demo phone " +
        clinic.contact.phone +
        ". Demo email " +
        clinic.contact.email +
        "."
      );
    case "Book a visit":
      return clinic.faq[0][1];
  }
}
export function Assistant({ book }: { book: () => void }) {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<Topic | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  useEffect(() => {
    if (open) closer.current?.focus();
  }, [open]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (open && e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);
  return (
    <div className="assistant-wrap">
      {open && (
        <section
          id="assistant-panel"
          aria-labelledby="assistant-title"
          className="assistant-panel"
        >
          <header>
            <MessageCircle size={22} />
            <h2 id="assistant-title">Patient assistant</h2>
            <button ref={closer} aria-label="Close assistant" onClick={close}>
              <X size={18} />
            </button>
          </header>
          <div className="assistant-body">
            <p className="kicker">Demo assistant</p>
            <p>How can I help with your visit?</p>
            <small>
              Choose a clinic topic. For personal medical advice, speak with a
              dentist.
            </small>
            <div className="topics">
              {topics.map((t) => (
                <button
                  key={t}
                  aria-pressed={t === topic}
                  onClick={() => setTopic(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {topic && (
                <div className="answer">
                  <strong>{topic}</strong>
                  <p>{answer(topic)}</p>
                  {topic === "Book a visit" && (
                    <button
                      className="inline-link"
                      onClick={() => {
                        close();
                        book();
                      }}
                    >
                      Open booking form <ArrowRight size={15} />
                    </button>
                  )}
                  {topic === "Contact details" && (
                    <a href="#contact" onClick={close} className="inline-link">
                      Go to contact <ArrowRight size={15} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}
      <button
        className="assistant-trigger"
        ref={trigger}
        aria-label={open ? "Hide patient assistant" : "Open patient assistant"}
        aria-expanded={open}
        aria-controls={open ? "assistant-panel" : undefined}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={23} /> : <MessageCircle size={23} />}
      </button>
    </div>
  );
}
