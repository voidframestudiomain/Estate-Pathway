"use client";

import { useState } from "react";

export default function InquiryForm({
  propertySlug,
  heading = "Request a visit",
}: {
  propertySlug?: string;
  heading?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ propertySlug, name, email, phone, message }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="border hairline bg-white p-6 text-center">
        <p className="text-lg font-bold">Thank you!</p>
        <p className="mt-1 text-sm text-neutral-600">
          We received your inquiry — an agent will contact you within 24 hours.
        </p>
      </div>
    );
  }

  const field =
    "w-full border-0 border-b border-neutral-300 bg-transparent px-1 py-2.5 text-sm outline-none focus:border-black";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 border hairline bg-white p-6"
    >
      <h2 className="font-display text-2xl">{heading}</h2>
      <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" className={field} />
      <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" aria-label="Email" className={field} />
      <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" aria-label="Phone" className={field} />
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Message (optional)"
        aria-label="Message"
        rows={3}
        className={field}
      />
      {status === "error" && (
        <p className="text-sm text-red-600">
          Could not send — please try again.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-50"
      >
        {status === "sending" ? "Sending..." : "Send inquiry"}
      </button>
      <p className="text-xs text-neutral-400">
        By submitting you agree to be contacted about this property.
      </p>
    </form>
  );
}
