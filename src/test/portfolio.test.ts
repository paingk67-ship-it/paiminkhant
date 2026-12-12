import { describe, it, expect, vi } from "vitest";
import { contactSchema, isContactConfigured, sendContact, projects, profile, languages } from "@/data/portfolio";

describe("Owner approval and contact rules", () => {
  it("uses the owner-supplied profile destinations", () => {
    expect(profile.githubUrl).toBe("https://github.com/paingk67-ship-it");
    expect(profile.email).toBe("martian.pi4@gmail.com");
    expect(profile.cvUrl).toContain("Pai_Min_Khant_CV.pdf");
  });
  it("uses the supplied Packet Tracer project without invented outcomes or technologies", () => {
    expect(projects[0]?.title).toBe("Large-Scale Network Infrastructure");
    expect(projects[0]?.technologies).toEqual(["Cisco Packet Tracer"]);
    expect(projects[0]?.details).toBeNull();
    expect(projects[0]?.image).toBeNull();
  });
  it("uses the owner-supplied LinkedIn destination", () => {
    expect(profile.linkedinUrl).toBe("https://www.linkedin.com/in/pai-min-khant-64123144a");
  });
  it("lists the Network Monitoring System with its owner-supplied live demo", () => {
    const netsight = projects.find(project => project.id === "netsight-network-monitoring");
    expect(netsight?.title).toBe("Network Monitoring System");
    expect(netsight?.demoUrl).toBe("https://netsight-network-mon-lhd8.bolt.host/");
    expect(netsight?.technologies).toEqual(["Network monitoring"]);
    expect(netsight?.details).toBeNull();
  });
  it("shows only the owner-stated languages and levels", () => {
    expect(languages.map(language => language.name)).toEqual(["English", "Burmese", "Chinese"]);
    expect(languages.map(language => language.level)).toEqual(["B2", "Native", "In progress"]);
  });
  it("never sends without EmailJS configuration", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    await expect(sendContact({ name: "Test visitor", email: "visitor@example.com", message: "Network opportunity", website: "" }, null)).rejects.toThrow("has not been sent");
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });
  it("requires confirmed recipient and complete public configuration", () => {
    expect(isContactConfigured({ serviceId: "service", templateId: "template", publicKey: "public", recipientConfirmed: false })).toBe(false);
    expect(isContactConfigured({ serviceId: "", templateId: "template", publicKey: "public", recipientConfirmed: true })).toBe(false);
    expect(isContactConfigured({ serviceId: "service", templateId: "template", publicKey: "public", recipientConfirmed: true })).toBe(true);
  });
  it("rejects invalid email, empty required fields, and honeypot submissions", () => {
    expect(contactSchema.safeParse({ name: "", email: "invalid", message: "", website: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "Visitor", email: "visitor@example.com", message: "Hello", website: "spam" }).success).toBe(false);
  });
});
