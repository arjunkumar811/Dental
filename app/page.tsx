"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Mail,
  MapPin,
  Microscope,
  Navigation,
  NotebookPen,
  Phone,
  Plus,
  Quote,
  Sprout,
  Users,
  type LucideIcon,
} from "lucide-react";
import { clinic, photo, type Dentist, type Service } from "@/lib/clinic";
import { Header } from "@/components/header";
import { Brand } from "@/components/brand";
import { Booking } from "@/components/booking";
import { Modal } from "@/components/modal";
import { Assistant } from "@/components/assistant";

type DialogView =
  | { type: "booking"; treatment?: string }
  | { type: "service"; item: Service }
  | { type: "dentist"; item: Dentist }
  | { type: "info"; title: string; body: string };
const trustIcons: LucideIcon[] = [
  NotebookPen,
  Microscope,
  HeartHandshake,
  Sprout,
];
const stepIcons: LucideIcon[] = [CalendarDays, Users, NotebookPen];
function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="kicker">
      <i />
      {children}
    </p>
  );
}
function Photo({
  src,
  alt,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      sizes={sizes}
      fill
      preload={priority}
      className="object-cover"
    />
  );
}

export default function Home() {
  const [dialog, setDialog] = useState<DialogView | null>(null);
  const [allServices, setAllServices] = useState(false);
  const [review, setReview] = useState(0);
  const [faq, setFaq] = useState<number | null>(0);
  const [pastHero, setPastHero] = useState(false);
  function book(treatment?: string) {
    setDialog({ type: "booking", treatment });
  }
  function info(title: string, body: string) {
    setDialog({ type: "info", title, body });
  }
  function integration(
    url: string,
    title: string,
    body: string,
    label: string,
  ) {
    return url ? (
      <a href={url} target="_blank" rel="noreferrer">
        {label}
      </a>
    ) : (
      <button onClick={() => info(title, body)}>{label}</button>
    );
  }
  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) =>
      setPastHero(!entry.isIntersecting),
    );
    observer.observe(hero);
    const reveal = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("arrived");
          reveal.unobserve(entry.target);
        }
      }),
    );
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
    return () => {
      observer.disconnect();
      reveal.disconnect();
    };
  }, []);
  const { contact, integrations } = clinic;
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header book={() => book()} />
      <main id="main">
        <section id="home" className="hero wrap">
          <div className="hero-copy">
            <Kicker>{clinic.tagline}</Kicker>
            <h1>
              {clinic.hero.first} <br />
              {clinic.hero.second}
              <br />
              <em>{clinic.hero.emphasis}</em>
            </h1>
            <p className="hero-desc">{clinic.description}</p>
            <div className="hero-actions">
              <button className="button" onClick={() => book()}>
                Book Your Visit <ArrowUpRight size={17} />
              </button>
              <a className="button secondary" href="#services">
                Explore Treatments <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <Photo
              src={clinic.hero.image}
              alt={clinic.hero.alt}
              sizes="(max-width: 720px) 95vw, 49vw"
              priority
            />
            <a href="#dentists" className="photo-link">
              <span className="avatars">
                {clinic.team.map((d) => (
                  <Image
                    key={d.id}
                    src={photo(d.id)}
                    alt=""
                    width={42}
                    height={42}
                  />
                ))}
              </span>
              <span>{clinic.hero.caption}</span>
              <span className="photo-arrow">
                <ArrowUpRight size={15} />
              </span>
            </a>
          </div>
        </section>
        <div className="trust-band">
          <ul className="trust wrap">
            {clinic.trust.map((t, i) => {
              const Icon = trustIcons[i];
              return (
                <li key={t}>
                  <span>
                    <Icon size={23} strokeWidth={1.55} />
                  </span>
                  {t}
                </li>
              );
            })}
          </ul>
        </div>

        <section className="section wrap" id="services">
          <div className="section-head reveal">
            <div>
              <Kicker>Our services</Kicker>
              <h2>
                Care for every <em>smile.</em>
              </h2>
            </div>
            <button
              className="text-button"
              aria-expanded={allServices}
              aria-controls="service-grid"
              onClick={() => setAllServices(!allServices)}
            >
              {allServices ? "Show fewer services" : "View all services"}{" "}
              {allServices ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </button>
          </div>
          <div className="service-grid" id="service-grid">
            {(allServices ? clinic.services : clinic.services.slice(0, 3)).map(
              (s) => (
                <article className="service" key={s.id}>
                  <div className="service-photo">
                    <Photo
                      src={photo(s.id)}
                      alt={s.alt}
                      sizes="(max-width: 640px) 92vw, 31vw"
                    />
                  </div>
                  <div className="service-body">
                    <span className="category">{s.group}</span>
                    <h3>{s.name}</h3>
                    <p>{s.intro}</p>
                    <button
                      className="inline-link"
                      onClick={() => setDialog({ type: "service", item: s })}
                      aria-label={"Learn more about " + s.name}
                    >
                      Learn more <ArrowUpRight size={15} />
                    </button>
                  </div>
                </article>
              ),
            )}
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="wrap split">
            <div className="about-photo">
              <Photo
                src={clinic.about.image}
                alt="A sunlit treatment room with oak cabinetry and a soft ivory dental chair"
                sizes="(max-width: 720px) 90vw, 46vw"
              />
            </div>
            <div className="split-copy reveal">
              <Kicker>About the clinic</Kicker>
              <h2>{clinic.about.title}</h2>
              <p>{clinic.about.copy}</p>
              <a className="button" href="#dentists">
                Meet Our Team <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section id="dentists" className="section wrap">
          <div className="section-head reveal">
            <div>
              <Kicker>Our dentists</Kicker>
              <h2>
                Meet your <em>care team.</em>
              </h2>
            </div>
            <p className="aside-copy">
              Three fictional dentist profiles, created for this demonstration.
            </p>
          </div>
          <div className="team-grid">
            {clinic.team.map((d) => (
              <article key={d.id}>
                <div className="team-photo">
                  <Photo
                    src={photo(d.id)}
                    alt={"Demonstration portrait of " + d.name}
                    sizes="(max-width: 640px) 92vw, 31vw"
                  />
                </div>
                <h3>{d.name}</h3>
                <span className="area">{d.area}</span>
                <p>{d.intro}</p>
                <button
                  className="inline-link"
                  aria-label={"View profile for " + d.name}
                  onClick={() => setDialog({ type: "dentist", item: d })}
                >
                  View profile <ArrowUpRight size={15} />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="process">
          <div className="wrap">
            <Kicker>Your first visit</Kicker>
            <h2>How appointments work.</h2>
            <ol className="steps">
              {clinic.steps.map(([title, body], i) => {
                const Icon = stepIcons[i];
                return (
                  <li key={title}>
                    <div className="step-line">
                      <span className="symbol">
                        <Icon size={22} />
                      </span>
                      <span>Step 0{i + 1}</span>
                    </div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="reviews wrap section">
          <div>
            <Kicker>Patient voices</Kicker>
            <h2>
              In their <em>words.</em>
            </h2>
            {integrations.reviewsUrl && (
              <a className="inline-link" href={integrations.reviewsUrl}>
                Google Reviews <ArrowUpRight size={15} />
              </a>
            )}
          </div>
          <div className="review-body">
            <Quote size={30} aria-hidden="true" />
            <div aria-live="polite">
              <blockquote>{clinic.reviews[review]}</blockquote>
              <p>
                Illustrative review · {review + 1} of {clinic.reviews.length}
              </p>
            </div>
            <div className="review-buttons">
              <button
                className="round"
                aria-label="Previous review"
                onClick={() =>
                  setReview(
                    (review + clinic.reviews.length - 1) %
                      clinic.reviews.length,
                  )
                }
              >
                <ChevronLeft />
              </button>
              <button
                className="round"
                aria-label="Next review"
                onClick={() => setReview((review + 1) % clinic.reviews.length)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </section>

        <section id="faq" className="faq-section">
          <div className="faq-layout wrap">
            <div>
              <Kicker>Patient FAQs</Kicker>
              <h2>
                Your questions,
                <br />
                <em>answered.</em>
              </h2>
            </div>
            <div>
              {clinic.faq.map(([q, a], i) => (
                <div className="faq-item" key={q}>
                  <h3>
                    <button
                      aria-expanded={faq === i}
                      aria-controls={"faq-" + i}
                      onClick={() => setFaq(faq === i ? null : i)}
                    >
                      {q}
                      <Plus size={18} className={faq === i ? "turned" : ""} />
                    </button>
                  </h3>
                  <div
                    className={"faq-answer" + (faq === i ? " expanded" : "")}
                    id={"faq-" + i}
                    aria-hidden={faq !== i}
                  >
                    <div>
                      <p>{a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section wrap">
          <div className="section-head">
            <div>
              <Kicker>Contact & location</Kicker>
              <h2>
                Plan your <em>visit.</em>
              </h2>
            </div>
            <button className="button" onClick={() => book()}>
              Book Your Visit <ArrowUpRight size={17} />
            </button>
          </div>
          <div className="contact-grid">
            <div className="contact-data">
              <h3>Opening hours</h3>
              {contact.hours.map(([day, hours]) => (
                <div className="hours" key={day}>
                  <span>{day}</span>
                  <strong>{hours}</strong>
                </div>
              ))}
              <h3>Get in touch</h3>
              <a href={"tel:" + contact.dial}>
                <Phone size={17} />
                {contact.phone}
              </a>
              <a href={"mailto:" + contact.email}>
                <Mail size={17} />
                {contact.email}
              </a>
              <small>Demonstration contact details</small>
            </div>
            {integrations.mapsEmbedUrl ? (
              <iframe
                title="Clinic location map"
                loading="lazy"
                src={integrations.mapsEmbedUrl}
                className="map"
              />
            ) : (
              <div className="map map-placeholder">
                <div className="map-card">
                  <MapPin />
                  <strong>{contact.location}</strong>
                  <small>Map preview for a future clinic</small>
                </div>
              </div>
            )}
            <div className="directions">
              <Navigation size={15} />
              {integration(
                integrations.directionsUrl,
                "Directions",
                "This is a fictional practice. Directions will be available when a verified clinic location is connected.",
                "Get directions",
              )}
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <Brand />
              <p>{clinic.description}</p>
            </div>
            <div>
              <h3>Explore</h3>
              {clinic.nav.map(([label, id]) => (
                <a key={id} href={"#" + id}>
                  {label}
                </a>
              ))}
              <a href="#faq">FAQs</a>
            </div>
            <div>
              <h3>Treatments</h3>
              {clinic.services.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setDialog({ type: "service", item: s })}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <div>
              <h3>Connect</h3>
              <a href={"tel:" + contact.dial}>{contact.phone}</a>
              <a href={"mailto:" + contact.email}>{contact.email}</a>
              {integration(
                integrations.instagramUrl,
                "Instagram",
                "This demonstration clinic has no Instagram account configured.",
                "Instagram",
              )}
              {integration(
                integrations.facebookUrl,
                "Facebook",
                "This demonstration clinic has no Facebook page configured.",
                "Facebook",
              )}
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {clinic.name}
            </span>
            <span>Fictional clinic · Portfolio demonstration</span>
            <button
              onClick={() =>
                info(
                  "Privacy policy",
                  "This portfolio demo keeps booking inputs in the open form and simulates requests in your browser. It does not send or store booking details. The assistant uses preset topics. Hosting providers may process standard connection logs to serve the website.",
                )
              }
            >
              Privacy policy
            </button>
          </div>
        </div>
      </footer>
      {pastHero && (
        <button className="mobile-book button" onClick={() => book()}>
          Book Your Visit <ArrowUpRight size={15} />
        </button>
      )}
      <Assistant book={() => book()} />
      {dialog && (
        <Modal onClose={() => setDialog(null)}>
          {dialog.type === "booking" ? (
            <Booking
              treatment={dialog.treatment}
              close={() => setDialog(null)}
            />
          ) : dialog.type === "info" ? (
            <>
              <Kicker>{clinic.name}</Kicker>
              <h2 id="dialog-title">{dialog.title}</h2>
              <p>{dialog.body}</p>
            </>
          ) : (
            <>
              <div
                className={
                  "detail-photo " +
                  (dialog.type === "dentist" ? "portrait" : "")
                }
              >
                <Photo
                  src={photo(dialog.item.id)}
                  alt={dialog.item.name}
                  sizes="540px"
                />
              </div>
              <Kicker>
                {dialog.type === "service"
                  ? dialog.item.group
                  : "Demonstration profile"}
              </Kicker>
              <h2 id="dialog-title">{dialog.item.name}</h2>
              {dialog.type === "service" ? (
                <>
                  <p>{dialog.item.detail}</p>
                  <p>{dialog.item.visit}</p>
                </>
              ) : (
                <>
                  <b>{dialog.item.area}</b>
                  <p>
                    {dialog.item.intro} {dialog.item.profile}
                  </p>
                </>
              )}
              <button
                className="button"
                onClick={() =>
                  book(dialog.type === "service" ? dialog.item.name : undefined)
                }
              >
                Book Your Visit <ArrowUpRight size={16} />
              </button>
            </>
          )}
        </Modal>
      )}
    </>
  );
}
