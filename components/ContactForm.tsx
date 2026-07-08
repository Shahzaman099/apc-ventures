"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";

import { Button } from "@/components/Button";

const projectTypes = [
  "Website or web platform",
  "Mobile app",
  "AI automation",
  "SaaS product",
  "CRM or ERP system",
  "Cloud modernization",
  "Not sure yet"
];

const budgetRanges = ["Under $5k", "$5k - $15k", "$15k - $50k", "$50k+", "Need guidance"];

type ContactFormState = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budgetRange: string;
  message: string;
};

type SubmitState = "idle" | "submitting" | "success" | "error";

const web3FormsAccessKey = "742eb5af-57a1-41d9-b6a9-cf1ad1566464";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialFormState: ContactFormState = {
  name: "",
  email: "",
  company: "",
  projectType: projectTypes[0],
  budgetRange: budgetRanges[0],
  message: ""
};

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormState>(initialFormState);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState("");

  const isSubmitting = submitState === "submitting";

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const field = event.target.name as keyof ContactFormState;
    setFormData((current) => ({
      ...current,
      [field]: event.target.value
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");

    const trimmedData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      company: formData.company.trim(),
      projectType: formData.projectType,
      budgetRange: formData.budgetRange,
      message: formData.message.trim()
    };

    if (!trimmedData.name) {
      setSubmitState("error");
      setFeedback("Please enter your name.");
      return;
    }

    if (!trimmedData.email || !emailPattern.test(trimmedData.email)) {
      setSubmitState("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (!trimmedData.message) {
      setSubmitState("error");
      setFeedback("Please share a short project message.");
      return;
    }

    setSubmitState("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          access_key: web3FormsAccessKey,
          subject: "New APC Ventures Project Inquiry",
          name: trimmedData.name,
          email: trimmedData.email,
          company: trimmedData.company,
          projectType: trimmedData.projectType,
          budgetRange: trimmedData.budgetRange,
          message: trimmedData.message
        })
      });

      const result = (await response.json().catch(() => null)) as { success?: boolean } | null;

      if (!response.ok || result?.success === false) {
        throw new Error("Unable to send your inquiry right now. Please try again.");
      }

      setSubmitState("success");
      setFeedback("Thanks! Your inquiry has been sent successfully.");
      setFormData(initialFormState);
    } catch {
      setSubmitState("error");
      setFeedback("Unable to send your inquiry right now. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card sm:p-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Project brief</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-navy">Tell us what you need.</h2>
        <p className="mt-3 leading-7 text-slate-600">
          Share enough context for a useful first response. No pressure, no generic sales script.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block min-w-0">
          <span className="text-sm font-semibold text-navy">Name</span>
          <input
            className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-light px-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
            placeholder="Your name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            required
          />
        </label>
        <label className="block min-w-0">
          <span className="text-sm font-semibold text-navy">Email</span>
          <input
            className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-light px-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
            placeholder="you@company.com"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </label>
        <label className="block min-w-0">
          <span className="text-sm font-semibold text-navy">Company</span>
          <input
            className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-light px-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
            placeholder="Company name"
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            autoComplete="organization"
          />
        </label>
        <label className="block min-w-0">
          <span className="text-sm font-semibold text-navy">Project Type</span>
          <select
            className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-light px-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
          >
            {projectTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <label className="block min-w-0 sm:col-span-2">
          <span className="text-sm font-semibold text-navy">Budget Range</span>
          <select
            className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-light px-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
            name="budgetRange"
            value={formData.budgetRange}
            onChange={handleChange}
          >
            {budgetRanges.map((range) => (
              <option key={range}>{range}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-5 block min-w-0">
        <span className="text-sm font-semibold text-navy">Message</span>
        <textarea
          className="mt-2 min-h-36 w-full rounded-2xl border border-slate-200 bg-light px-4 py-3 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
          placeholder="Share your goals, timeline, features, current tools, audience, or business problem."
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
        />
      </label>

      {feedback ? (
        <div
          role={submitState === "error" ? "alert" : "status"}
          className={
            submitState === "error"
              ? "mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium leading-6 text-red-700"
              : "mt-5 rounded-2xl border border-primary/15 bg-[#F3F8FF] px-4 py-3 text-sm font-medium leading-6 text-primary"
          }
        >
          {feedback}
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-slate-500">We typically respond within one business day.</p>
        <Button type="submit" disabled={isSubmitting} className="w-full disabled:pointer-events-none disabled:opacity-70 sm:w-auto">
          {isSubmitting ? "Sending..." : "Send Inquiry"}
        </Button>
      </div>
    </form>
  );
}
