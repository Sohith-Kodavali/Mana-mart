"use client";

import { useFormStatus } from "react-dom";
import { ArrowRight } from "lucide-react";

export default function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Signing in…" : "Open dashboard"} <ArrowRight size={17} />
    </button>
  );
}
