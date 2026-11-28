"use client";

import React, { useState } from "react";
import { CalendarCheck, Info } from "lucide-react";

interface FormState {
  name: string;
  contact: string;
  date: string;
  time: string;
  guests: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  contact: "",
  date: "",
  time: "18:30",
  guests: "2",
  message: "",
};

export function Reservation() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedDemo, setSubmittedDemo] = useState<FormState | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!form.contact.trim() || form.contact.trim().length < 5) {
      nextErrors.contact = "Please enter a valid email address or phone number.";
    }
    if (!form.date) {
      nextErrors.date = "Please select a preferred date.";
    }
    if (!form.time) {
      nextErrors.time = "Please choose a preferred time.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedDemo({ ...form });
  };

  return (
    <section
      id="reserve"
      className="relative isolate overflow-hidden bg-pine py-20 text-parchment sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="rounded-sm border border-gold/25 bg-forest/85 p-6 shadow-2xl shadow-black/40 sm:p-10 md:p-14">
          <div className="text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
              Table Inquiry · Portfolio Demo
            </p>
            <h2 className="text-fluid-display mt-2 font-serif font-medium text-parchment">
              Your Table in the Hills Awaits.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-mist">
              Preview the table reservation flow for Pahadi Adda Kolkata. This
              is an interactive demonstration — no live booking is transmitted.
            </p>
          </div>

          {submittedDemo ? (
            <div
              role="status"
              className="mt-10 rounded-sm border border-gold/40 bg-pine/70 p-6 text-center sm:p-8"
            >
              <CalendarCheck className="mx-auto h-9 w-9 text-gold" />
              <h3 className="mt-3 font-serif text-2xl text-parchment">
                Demo Request Previewed
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-parchment/85">
                Thank you, <span className="font-semibold text-gold">{submittedDemo.name}</span>.
                Your sample request for{" "}
                <span className="font-semibold">{submittedDemo.guests} guests</span> on{" "}
                <span className="font-semibold">{submittedDemo.date}</span> at{" "}
                <span className="font-semibold">{submittedDemo.time}</span> passed
                validation. Because this is a portfolio demo without a backend,
                no real reservation has been booked.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedDemo(null);
                  setForm(INITIAL_FORM);
                }}
                className="mt-6 rounded-sm border border-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold transition hover:bg-gold hover:text-forest"
              >
                Reset Demo Form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-xs font-medium uppercase tracking-[0.16em] text-parchment/85"
                  >
                    Guest Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Aarav Sen"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-2 w-full rounded-sm border border-parchment/20 bg-pine/60 px-4 py-3 text-sm text-parchment placeholder:text-mist/50 focus:border-gold focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-terracotta">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-contact"
                    className="block text-xs font-medium uppercase tracking-[0.16em] text-parchment/85"
                  >
                    Email or Phone *
                  </label>
                  <input
                    id="res-contact"
                    type="text"
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    placeholder="e.g. you@example.com"
                    aria-invalid={Boolean(errors.contact)}
                    className="mt-2 w-full rounded-sm border border-parchment/20 bg-pine/60 px-4 py-3 text-sm text-parchment placeholder:text-mist/50 focus:border-gold focus:outline-none"
                  />
                  {errors.contact && (
                    <p className="mt-1.5 text-xs text-terracotta">
                      {errors.contact}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-xs font-medium uppercase tracking-[0.16em] text-parchment/85"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    aria-invalid={Boolean(errors.date)}
                    className="mt-2 w-full rounded-sm border border-parchment/20 bg-pine/60 px-4 py-3 text-sm text-parchment focus:border-gold focus:outline-none"
                  />
                  {errors.date && (
                    <p className="mt-1.5 text-xs text-terracotta">{errors.date}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs font-medium uppercase tracking-[0.16em] text-parchment/85"
                    >
                      Time *
                    </label>
                    <input
                      id="res-time"
                      type="time"
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      aria-invalid={Boolean(errors.time)}
                      className="mt-2 w-full rounded-sm border border-parchment/20 bg-pine/60 px-3 py-3 text-sm text-parchment focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs font-medium uppercase tracking-[0.16em] text-parchment/85"
                    >
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="mt-2 w-full rounded-sm border border-parchment/20 bg-pine/60 px-3 py-3 text-sm text-parchment focus:border-gold focus:outline-none"
                    >
                      {["1", "2", "3", "4", "5", "6+"].map((num) => (
                        <option key={num} value={num} className="bg-forest">
                          {num} {num === "1" ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-message"
                  className="block text-xs font-medium uppercase tracking-[0.16em] text-parchment/85"
                >
                  Optional Note
                </label>
                <textarea
                  id="res-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Window corner preference, tea pairing note..."
                  className="mt-2 w-full rounded-sm border border-parchment/20 bg-pine/60 px-4 py-3 text-sm text-parchment placeholder:text-mist/50 focus:border-gold focus:outline-none"
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-4 border-t border-parchment/15 pt-5 sm:flex-row sm:items-center">
                <p className="inline-flex items-center gap-2 text-xs text-mist">
                  <Info className="h-4 w-4 shrink-0 text-gold" />
                  <span>
                    Interactive Demo Only — does not confirm real bookings.
                  </span>
                </p>

                <button
                  type="submit"
                  className="w-full rounded-sm bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest transition hover:bg-parchment sm:w-auto"
                >
                  Preview Reservation
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
