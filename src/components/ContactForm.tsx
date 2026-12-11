"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  BUDGET_BY_PROJECT_TYPE,
  contactSchema,
  PROJECT_TYPES,
  type ProjectType,
} from "@/lib/contact-schema";

interface FieldErrors {
  name?: string[];
  email?: string[];
  company?: string[];
  projectType?: string[];
  budgetRange?: string[];
  description?: string[];
}

export function ContactForm() {
  const formStartedAtRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState<string>("");
  const [budgetRange, setBudgetRange] = useState<string>("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const availableBudgets =
    projectType && projectType in BUDGET_BY_PROJECT_TYPE
      ? BUDGET_BY_PROJECT_TYPE[projectType as ProjectType]
      : [];

  function handleProjectTypeChange(nextType: string) {
    setProjectType(nextType);
    setBudgetRange("");
    setFieldErrors((prev) => ({
      ...prev,
      projectType: undefined,
      budgetRange: undefined,
    }));
  }

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successData, setSuccessData] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setFieldErrors({});

    const payload = {
      name,
      email,
      company,
      projectType,
      budgetRange,
      description,
      website,
      formStartedAt: formStartedAtRef.current,
    };

    const clientCheck = contactSchema.safeParse(payload);
    if (!clientCheck.success) {
      setFieldErrors(clientCheck.error.flatten().fieldErrors);
      setErrorMsg("Please review the highlighted fields below.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setErrorMsg(
          data.error || "Unable to submit your inquiry. Please try again."
        );
        return;
      }

      setSuccessData({
        referenceId: data.referenceId,
        message: data.message,
      });
      setName("");
      setEmail("");
      setCompany("");
      setProjectType("");
      setBudgetRange("");
      setDescription("");
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (successData) {
    return (
      <div className="rounded-3xl border border-[#00D4FF]/35 bg-surface/70 p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#4263EB]/15 text-[#4263EB] dark:text-[#00D4FF]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="mt-5 text-2xl font-semibold text-foreground">
          Inquiry Received
        </h2>
        <p className="mt-2 text-sm text-muted">{successData.message}</p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 font-mono text-xs text-foreground">
          Reference ID:{" "}
          <span className="font-semibold text-[#4263EB] dark:text-[#00D4FF]">
            {successData.referenceId}
          </span>
        </div>
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setSuccessData(null)}
            className="rounded-full border border-border bg-background px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-[#4263EB]/50"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-3xl border border-border bg-surface/50 p-6 sm:p-9"
    >
      {/* Honeypot hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
        >
          {errorMsg}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            Name <span className="text-[#4263EB] dark:text-[#00D4FF]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-[#4263EB] focus:outline-none focus:ring-2 focus:ring-[#4263EB]/25"
          />
          {fieldErrors.name?.[0] && (
            <p className="mt-1.5 text-xs text-red-500">{fieldErrors.name[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            Email <span className="text-[#4263EB] dark:text-[#00D4FF]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-[#4263EB] focus:outline-none focus:ring-2 focus:ring-[#4263EB]/25"
          />
          {fieldErrors.email?.[0] && (
            <p className="mt-1.5 text-xs text-red-500">
              {fieldErrors.email[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company or organization (optional)"
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-[#4263EB] focus:outline-none focus:ring-2 focus:ring-[#4263EB]/25"
          />
          {fieldErrors.company?.[0] && (
            <p className="mt-1.5 text-xs text-red-500">
              {fieldErrors.company[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="projectType"
            className="block text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            Project Type{" "}
            <span className="text-[#4263EB] dark:text-[#00D4FF]">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            required
            value={projectType}
            onChange={(e) => handleProjectTypeChange(e.target.value)}
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-[#4263EB] focus:outline-none focus:ring-2 focus:ring-[#4263EB]/25"
          >
            <option value="">Select a project type</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {fieldErrors.projectType?.[0] && (
            <p className="mt-1.5 text-xs text-red-500">
              {fieldErrors.projectType[0]}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="budgetRange"
          className="block text-xs font-semibold uppercase tracking-wider text-foreground"
        >
          Budget Range{" "}
          <span className="text-[#4263EB] dark:text-[#00D4FF]">*</span>
        </label>
        <select
          id="budgetRange"
          name="budgetRange"
          required
          disabled={availableBudgets.length === 0}
          value={budgetRange}
          onChange={(e) => {
            setBudgetRange(e.target.value);
            setFieldErrors((prev) => ({ ...prev, budgetRange: undefined }));
          }}
          className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-[#4263EB] focus:outline-none focus:ring-2 focus:ring-[#4263EB]/25 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {availableBudgets.length === 0 ? (
            <option value="">Select your project type first.</option>
          ) : (
            <>
              <option value="">Select a budget range</option>
              {availableBudgets.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </>
          )}
        </select>
        {fieldErrors.budgetRange?.[0] && (
          <p className="mt-1.5 text-xs text-red-500">
            {fieldErrors.budgetRange[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-xs font-semibold uppercase tracking-wider text-foreground"
        >
          Project Description{" "}
          <span className="text-[#4263EB] dark:text-[#00D4FF]">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us about your goals, timeline, and key features..."
          className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-[#4263EB] focus:outline-none focus:ring-2 focus:ring-[#4263EB]/25"
        />
        {fieldErrors.description?.[0] && (
          <p className="mt-1.5 text-xs text-red-500">
            {fieldErrors.description[0]}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4263EB] px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-[#4263EB]/20 transition-all hover:bg-[#3653d3] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Inquiry...
          </>
        ) : (
          <>
            Send Inquiry
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
