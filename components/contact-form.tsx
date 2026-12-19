"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { whatsappLink } from "@/lib/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [topic, setTopic] = useState("ai");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setError("Please add your name and a short note about the problem.");
      setSent(false);
      return;
    }

    const topicLabel =
      topic === "ai"
        ? "AI, RPA and technology"
        : topic === "experience"
          ? "Sales, marketing, process or operations"
          : "Both practices";

    const text = [
      `Hello Amit, I am ${trimmedName}.`,
      company.trim() ? `Company: ${company.trim()}.` : "",
      `I want to talk about ${topicLabel}.`,
      trimmedMessage,
    ]
      .filter(Boolean)
      .join(" ");

    setError("");
    setSent(true);
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            className="h-11 bg-card"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company, if you have one</Label>
          <Input
            id="company"
            name="company"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            autoComplete="organization"
            className="h-11 bg-card"
          />
        </div>
      </div>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">What should we talk about?</legend>
        <div className="grid gap-2">
          {[
            { id: "ai", label: "AI, RPA and technology" },
            { id: "experience", label: "Sales, marketing, process or operations" },
            { id: "both", label: "Both — the work sits across the two" },
          ].map((option) => (
            <label
              key={option.id}
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-card px-3 py-3 text-sm"
            >
              <input
                type="radio"
                name="topic"
                value={option.id}
                checked={topic === option.id}
                onChange={() => setTopic(option.id)}
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="space-y-2">
        <Label htmlFor="message">What is stuck?</Label>
        <Textarea
          id="message"
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          className="min-h-32 bg-card"
          placeholder="Describe it in your own words. Numbers help."
        />
      </div>
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      {sent ? (
        <p className="text-sm text-muted-foreground" role="status">
          WhatsApp should open with your note. If it does not, call or message{" "}
          +91 70222 71111.
        </p>
      ) : null}
      <Button type="submit" size="lg" className="h-11 px-5">
        Send on WhatsApp
      </Button>
    </form>
  );
}
