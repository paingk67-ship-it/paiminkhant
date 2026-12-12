import { z } from "zod";
import cvAsset from "@/assets/Pai_Min_Khant_CV.pdf.asset.json";
import netsightAsset from "@/assets/netsight-card.png.asset.json";

export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  technologies: string[];
  image: string | null;
  githubUrl: string | null;
  demoUrl: string | null;
  details: string | null;
}

// Owner-supplied destinations only. Null means not yet provided.
export const profile: {
  githubUrl: string | null;
  linkedinUrl: string | null;
  email: string | null;
  cvUrl: string | null;
} = {
  githubUrl: "https://github.com/paingk67-ship-it",
  linkedinUrl: "https://www.linkedin.com/in/pai-min-khant-64123144a",
  email: "martian.pi4@gmail.com",
  cvUrl: cvAsset.url,
};

export const projects: Project[] = [{
  id: "packet-tracer-infrastructure",
  title: "Large-Scale Network Infrastructure",
  category: "NETWORK INFRASTRUCTURE / LEARNING PROJECT",
  summary: "A hands-on network infrastructure design project built in Cisco Packet Tracer.",
  technologies: ["Cisco Packet Tracer"],
  image: null,
  githubUrl: null,
  demoUrl: null,
  details: null,
}, {
  id: "netsight-network-monitoring",
  title: "Network Monitoring System",
  category: "NETWORK MONITORING / LIVE DEMO",
  summary: "NetSight, a network monitoring platform: live device health metrics, alerts, and role-based access in one console.",
  technologies: ["Network monitoring"],
  image: netsightAsset.url,
  githubUrl: null,
  demoUrl: "https://netsight-network-mon-lhd8.bolt.host/",
  details: null,
}];

export interface Language {
  name: string;
  level: string;
  proficiency: number;
}

// Owner-stated languages only; proficiency is a visual width, not a credential.
export const languages: Language[] = [
  { name: "English", level: "B2", proficiency: 0.66 },
  { name: "Burmese", level: "Native", proficiency: 1 },
  { name: "Chinese", level: "In progress", proficiency: 0.28 },
];

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  message: z.string().trim().min(1, "Please enter a message.").max(1000),
  website: z.string().max(0, "Unable to send this message."),
});
export type ContactValues = z.infer<typeof contactSchema>;
export type EmailConfig = { serviceId: string; templateId: string; publicKey: string; recipientConfirmed: boolean };
// Populate only after the owner confirms the intended recipient and EmailJS template.
export const emailConfig: EmailConfig | null = { serviceId: "service_jo8tcou", templateId: "template_i5re5mj", publicKey: "0SAZOX3iDMuwb1zUt", recipientConfirmed: true };
export function isContactConfigured(config: EmailConfig | null): config is EmailConfig {
  return Boolean(config?.serviceId.trim() && config.templateId.trim() && config.publicKey.trim() && config.recipientConfirmed);
}
export async function sendContact(values: ContactValues, config: EmailConfig | null): Promise<void> {
  const validated = contactSchema.parse(values);
  if (!isContactConfigured(config)) throw new Error("Email delivery is not configured yet. Your message has not been sent.");
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ service_id: config.serviceId, template_id: config.templateId, user_id: config.publicKey,
      template_params: { from_name: validated.name, reply_to: validated.email, message: validated.message } }),
  });
  if (!response.ok) throw new Error("Your message could not be sent. Please try again later.");
}
