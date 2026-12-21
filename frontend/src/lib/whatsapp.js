export const ADMIN_WHATSAPP_NUMBER = "919360380276";

export function normalizeWhatsAppPhone(phone, defaultCountryCode = "91") {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) return `${defaultCountryCode}${digits}`;
  return digits;
}

export function extractBookingPhone(pickup) {
  return normalizeWhatsAppPhone(
    pickup?.phone ||
      pickup?.customer_phone ||
      pickup?.contact_phone ||
      pickup?.mobile ||
      pickup?.user?.phone ||
      ""
  );
}

export function buildWelcomeWhatsAppMessage(user) {
  const name = user?.name || "Member";
  const role = user?.role || "user";
  const district = user?.district ? `\nDistrict: ${user.district}` : "";
  const org = user?.organization ? `\nOrganization: ${user.organization}` : "";

  return [
    `*Welcome to ScrapFlow!*`,
    `Hello ${name}, your session is now active.`,
    `Account: ${user?.email || ""}`,
    `Role: ${role}${district}${org}`,
  ].join("\n");
}

export function buildBookingWhatsAppMessage(pickup, overrideStatus = null) {
  const statusLabel = overrideStatus || pickup?.status || "Updated";
  const customerName = pickup?.customer_name || pickup?.name || "Customer";
  const reason =
    pickup?.returned_reason ||
    pickup?.cancelled_reason ||
    pickup?.reason ||
    "";

  const lines = [
    `*ScrapFlow Pickup Update — ${statusLabel}*`,
    `Hello ${customerName},`,
    `Order ID: ${pickup?.id || "—"}`,
    `Status: ${statusLabel}`,
    `Material: ${pickup?.material || "—"}`,
    `Weight: ${pickup?.weight_kg ?? 0} kg`,
    `Amount: ₹${pickup?.amount ?? 0}`,
  ];

  if (pickup?.preferred_date) {
    lines.push(`Pickup Date: ${pickup.preferred_date}`);
  }
  if (pickup?.otp && !["Completed", "Cancelled", "Returned"].includes(statusLabel)) {
    lines.push(`Pickup OTP: ${pickup.otp}`);
  }
  if (pickup?.district || pickup?.address) {
    lines.push(
      `Location: ${[pickup?.address, pickup?.district].filter(Boolean).join(", ")}`
    );
  }
  if (pickup?.assigned_name) {
    lines.push(
      `Partner: ${pickup.assigned_name}${
        pickup?.assigned_vehicle ? ` (${pickup.assigned_vehicle})` : ""
      }`
    );
  }
  if ((statusLabel === "Cancelled" || statusLabel === "Returned") && reason) {
    lines.push(`Reason: ${reason}`);
  }

  return lines.join("\n");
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

export function sendWhatsAppToBooker(
  pickup,
  overrideStatus = null,
  fallbackPhone = null
) {
  const bookerPhone = extractBookingPhone(pickup);
  const recipient = bookerPhone || (fallbackPhone ? normalizeWhatsAppPhone(fallbackPhone) : "");

  if (!recipient) {
    return { ok: false, reason: "missing_phone" };
  }

  const text = buildBookingWhatsAppMessage(pickup, overrideStatus);
  const win = openDirectWhatsApp(recipient, text);
  return { ok: true, phone: recipient, window: win };
}