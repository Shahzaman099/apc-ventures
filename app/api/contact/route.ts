import { NextResponse } from "next/server";

type ContactRequest = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budgetRange: string;
  message: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function parseContactRequest(value: unknown): ContactRequest | null {
  if (!isRecord(value)) {
    return null;
  }

  return {
    name: getText(value.name),
    email: getText(value.email),
    company: getText(value.company),
    projectType: getText(value.projectType),
    budgetRange: getText(value.budgetRange),
    message: getText(value.message)
  };
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request payload." }, { status: 400 });
  }

  const contact = parseContactRequest(payload);

  if (!contact) {
    return NextResponse.json({ message: "Invalid request payload." }, { status: 400 });
  }

  if (!contact.name) {
    return NextResponse.json({ message: "Please enter your name." }, { status: 400 });
  }

  if (!contact.email || !emailPattern.test(contact.email)) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  if (!contact.message) {
    return NextResponse.json({ message: "Please share a short project message." }, { status: 400 });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    return NextResponse.json({ message: "Contact service is not configured yet." }, { status: 500 });
  }

  try {
    const web3FormsResponse = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: "New APC Ventures project inquiry",
        from_name: "APC Ventures Website",
        name: contact.name,
        email: contact.email,
        company: contact.company || "Not provided",
        project_type: contact.projectType || "Not specified",
        budget_range: contact.budgetRange || "Not specified",
        message: contact.message
      })
    });

    const result = (await web3FormsResponse.json().catch(() => null)) as { success?: boolean; message?: string } | null;

    if (!web3FormsResponse.ok || result?.success === false) {
      return NextResponse.json(
        { message: result?.message || "Unable to send your inquiry right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ message: "Your inquiry has been sent successfully." });
  } catch {
    return NextResponse.json({ message: "Unable to send your inquiry right now. Please try again." }, { status: 502 });
  }
}
