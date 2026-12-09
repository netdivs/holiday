"use server";

import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { inquiryServerSchema } from "@/lib/validation";

export type InquiryActionResult = { ok: true; reference: string } | { ok: false; error: string };

export async function submitInquiry(input: unknown): Promise<InquiryActionResult> {
  const parsed = inquiryServerSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: "Please check the form and try again." };
  }

  const data = parsed.data;
  const reference = randomUUID();
  const record = {
    id: reference,
    name: data.name,
    email: data.email,
    phone: data.phone || null,
    check_in: data.checkIn || null,
    check_out: data.checkOut || null,
    guests: data.guests ? Number(data.guests) : null,
    message: data.message,
    property_slug: data.propertySlug ?? null,
    source: data.source,
    status: "new",
    created_at: new Date().toISOString(),
  };

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && serviceRoleKey) {
    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { error } = await supabase.from("inquiries").insert(record);

    if (error) {
      console.error("Supabase inquiry insert failed", error.message);
      return {
        ok: false,
        error: "We could not send your enquiry. Please try again or email us directly.",
      };
    }

    return { ok: true, reference };
  }

  // Local preview adapter. Supabase is wired as soon as the project credentials are provided.
  try {
    const dataDir = path.join(process.cwd(), ".data");
    await mkdir(dataDir, { recursive: true });
    await appendFile(
      path.join(dataDir, "inquiries.jsonl"),
      `${JSON.stringify(record)}\n`,
      "utf8",
    );
    return { ok: true, reference };
  } catch (error) {
    console.error("Local inquiry write failed", error);
    return {
      ok: false,
      error: "We could not send your enquiry. Please try again or email us directly.",
    };
  }
}
