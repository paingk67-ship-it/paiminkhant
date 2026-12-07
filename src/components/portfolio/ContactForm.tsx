import { useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle, CheckCircle2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, emailConfig, isContactConfigured, sendContact } from "@/data/portfolio";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [notice, setNotice] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const parsed = contactSchema.safeParse(Object.fromEntries(fields));
    if (!parsed.success) { setStatus("error"); setNotice(parsed.error.issues[0]?.message ?? "Please check the form."); return; }
    if (!isContactConfigured(emailConfig)) { setStatus("error"); setNotice("Email delivery is not configured yet. Your message has not been sent."); return; }
    setStatus("sending"); setNotice("");
    try { await sendContact(parsed.data, emailConfig); setStatus("success"); setNotice("Your message has been sent. Thank you for reaching out."); form.reset(); }
    catch (error) { setStatus("error"); setNotice(error instanceof Error ? error.message : "Unable to send your message."); }
  }
  return <form onSubmit={submit} className="contact-form">
    <div className="form-title"><span>Start a conversation</span><ArrowUpRight size={20} /></div>
    <div className="form-row">
      <div><label htmlFor="contact-name">Your name</label><Input id="contact-name" name="name" required maxLength={100} autoComplete="name" placeholder="Name" /></div>
      <div><label htmlFor="contact-email">Email address</label><Input id="contact-email" name="email" type="email" required maxLength={255} autoComplete="email" placeholder="you@company.com" /></div>
    </div>
    <label htmlFor="contact-message">Your message</label><Textarea id="contact-message" name="message" required maxLength={1000} rows={4} placeholder="Tell me a little about the opportunity…" />
    <div className="honeypot" aria-hidden="true"><label htmlFor="contact-website">Website</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
    {!isContactConfigured(emailConfig) && <p className="setup-note"><Info size={15} /> Email setup pending. Messages cannot be delivered yet.</p>}
    <Button size="lg" type="submit" disabled={status === "sending"} className="send-button">{status === "sending" ? <LoaderCircle className="animate-spin" /> : status === "success" ? <CheckCircle2 /> : <ArrowUpRight />}{status === "sending" ? "Sending…" : "Send message"}</Button>
    <p className={status === "error" ? "form-notice text-destructive" : "form-notice text-muted-foreground"} aria-live="polite">{notice}</p>
  </form>;
}
