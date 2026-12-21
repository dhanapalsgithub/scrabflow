export const ADMIN_WHATSAPP_NUMBER = "919360380276";

export function normalizeWhatsAppPhone(phone, defaultCountryCode = "91") {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) return `${defaultCountryCode}${digits}`;
  return digits;
}

export function buildWelcomeWhatsAppMessage(user) {
  const name = user?.name || "Member";
  const role = user?.role || "user";
  const district = user?.district ? `\nDistrict: ${user.district}` : "";
  const org = user?.organization ? `\nOrganization: ${user.organization}` : "";

  return [
    `*Welcome to ReLoop!*`,
    `Hello ${name}, your session is now active.`,
    `Account: ${user?.email || ""}`,
    `Role: ${role}${district}${org}`,
  ].join("\n");
}

export function openDirectWhatsApp(phone, message) {
  const target = normalizeWhatsAppPhone(phone) || ADMIN_WHATSAPP_NUMBER;
  const url = `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
  return window.open(url, "_blank", "noopener,noreferrer");
}

export function sendWelcomeWhatsApp(user, fallbackPhone = ADMIN_WHATSAPP_NUMBER) {
  const recipient = normalizeWhatsAppPhone(user?.phone) || fallbackPhone;
  const text = buildWelcomeWhatsAppMessage(user);
  return openDirectWhatsApp(recipient, text);
}