import { google } from "googleapis";
import type { ApplyFormData } from "./schema";
import type { ContactFormData } from "./schema";
import { calculateQuoteLegacy, formatCurrency } from "./pricing";
import { getGoogleAuth } from "./google";

/*
 * Applications tab columns:
 * A  Timestamp
 * B  Traffic Source
 * C  Landing Page
 * D  Practice Name
 * E  Practice Type
 * F  Practice City
 * G  Practice State
 * H  Website
 * I  Owner Phone
 * J  Owner Email
 * K  Years in Practice
 * L  Board Certified
 * M  Cities Listed In
 * N  Featured Listing Cities
 * O  Specialties
 * P  Insurance Accepted
 * Q  Contact First Name
 * R  Contact Last Name
 * S  Contact Email
 * T  Contact Phone
 * U  Title / Role
 * V  Notes
 * W  Quote Total
 * X  Pricing Breakdown
 * Y  Card Number
 * Z  Card Expiry
 * AA Name on Card
 * AB Billing Address
 * AC Billing City
 * AD Billing State
 * AE Billing ZIP
 *
 * Top-Spots tab columns (A–E) — one row per city holding the Featured Listing:
 * A  State   B  City   C  Status ("active")   D  Practice Name   E  Timestamp
 */

const FEATURED_TAB = "Top-Spots";

async function getSheets() {
  const auth = getGoogleAuth(["https://www.googleapis.com/auth/spreadsheets"]);
  const sheetId = process.env.LEADS_SHEET_ID;
  if (!auth || !sheetId) return null;
  const client = await auth.getClient();
  return { sheets: google.sheets({ version: "v4", auth: client as never }), sheetId };
}

async function insertRowAt2(
  sheets: ReturnType<typeof google.sheets>,
  sheetId: string,
  tabName: string,
  tabId: number,
  values: (string | number | boolean)[],
) {
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: sheetId,
    requestBody: {
      requests: [
        {
          insertDimension: {
            range: { sheetId: tabId, dimension: "ROWS", startIndex: 1, endIndex: 2 },
            inheritFromBefore: false,
          },
        },
      ],
    },
  });

  await sheets.spreadsheets.values.update({
    spreadsheetId: sheetId,
    range: `${tabName}!A2`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [values] },
  });
}

async function getTabId(
  sheets: ReturnType<typeof google.sheets>,
  sheetId: string,
  tabName: string,
): Promise<number> {
  const meta = await sheets.spreadsheets.get({ spreadsheetId: sheetId });
  const sheet = meta.data.sheets?.find((s) => s.properties?.title === tabName);
  const tabId = sheet?.properties?.sheetId;
  if (tabId == null) throw new Error(`Tab "${tabName}" not found in sheet`);
  return tabId;
}

async function ensureTab(
  sheets: ReturnType<typeof google.sheets>,
  sheetId: string,
  tabName: string,
  headers: string[],
): Promise<number> {
  const meta = await sheets.spreadsheets.get({ spreadsheetId: sheetId });
  const existing = meta.data.sheets?.find((s) => s.properties?.title === tabName);
  if (existing?.properties?.sheetId != null) return existing.properties.sheetId;

  const addRes = await sheets.spreadsheets.batchUpdate({
    spreadsheetId: sheetId,
    requestBody: { requests: [{ addSheet: { properties: { title: tabName } } }] },
  });
  const newTabId = addRes.data.replies?.[0]?.addSheet?.properties?.sheetId;
  if (newTabId == null) throw new Error(`Failed to create tab "${tabName}"`);

  await sheets.spreadsheets.values.update({
    spreadsheetId: sheetId,
    range: `${tabName}!A1`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [headers] },
  });

  return newTabId;
}

export async function appendLead(
  data: ApplyFormData,
  meta: { referer: string; landingPage: string },
): Promise<void> {
  const conn = await getSheets();
  if (!conn) {
    console.log("[sheets] Skipping — credentials not configured.", { practiceName: data.practiceName });
    return;
  }
  const { sheets, sheetId } = conn;

  const tabId = await ensureTab(sheets, sheetId, "Applications", [
    "Timestamp", "Traffic Source", "Landing Page", "Practice Name", "Practice Type",
    "Practice City", "Practice State", "Website", "Owner Phone", "Owner Email",
    "Years in Practice", "Board Certified", "Cities", "Featured Cities", "Specialties",
    "Insurance", "Contact First", "Contact Last", "Contact Email", "Contact Phone",
    "Title", "Notes", "Quote Total", "Pricing Breakdown",
    "Card Number", "Card Expiry", "Name on Card",
    "Billing Address", "Billing City", "Billing State", "Billing ZIP",
  ]);

  const quote = calculateQuoteLegacy({ locations: data.locations, featuredLocations: data.featuredLocations });

  const pricingBreakdown = [
    ...quote.lineItems.map((li) => `${li.label}: ${formatCurrency(li.amount)}`),
    `Total: ${formatCurrency(quote.total)}`,
  ].join(" | ");

  const row = [
    new Date().toISOString(),
    meta.referer || "direct",
    meta.landingPage || "/apply",
    data.practiceName,
    data.practiceType,
    data.practiceCity,
    data.practiceState,
    data.website ?? "",
    data.ownerPhone,
    data.ownerEmail,
    data.yearsInPractice ?? "",
    data.boardCertified ? "Yes" : "No",
    data.locations.map((l) => `${l.city}, ${l.state}`).join("; "),
    data.featuredLocations.length > 0 ? data.featuredLocations.map((k) => k.replace("|", ", ")).join("; ") : "No",
    data.specialties.join("; "),
    data.insuranceAccepted ?? "",
    data.contactFirstName,
    data.contactLastName,
    data.email,
    data.contactPhone,
    data.contactTitle ?? "",
    data.notes ?? "",
    formatCurrency(quote.total),
    pricingBreakdown,
    data.cardNumber,
    data.cardExpiry,
    data.cardName,
    data.billingAddress,
    data.billingCity,
    data.billingState,
    data.billingZip,
  ];

  await insertRowAt2(sheets, sheetId, "Applications", tabId, row);

  // Record each Featured city in the Top-Spots inventory tab (one row per city)
  if (data.featuredLocations.length > 0) {
    const inventoryRows = data.featuredLocations.map((key) => {
      const [city, state] = key.split("|");
      return [state ?? "", city ?? "", "active", data.practiceName, new Date().toISOString()];
    });
    try {
      await ensureTab(sheets, sheetId, FEATURED_TAB, [
        "State", "City", "Status", "Practice Name", "Timestamp",
      ]);
      await sheets.spreadsheets.values.append({
        spreadsheetId: sheetId,
        range: `${FEATURED_TAB}!A:E`,
        valueInputOption: "USER_ENTERED",
        requestBody: { values: inventoryRows },
      });
    } catch (e) {
      console.error(`[sheets] Could not write ${FEATURED_TAB} rows:`, e);
    }
  }
}

export async function appendContact(
  data: ContactFormData & { phone?: string },
  meta: { referer: string; landingPage: string },
): Promise<void> {
  const conn = await getSheets();
  if (!conn) {
    console.log("[sheets] Skipping — credentials not configured.", { email: data.email });
    return;
  }
  const { sheets, sheetId } = conn;

  const tabId = await ensureTab(sheets, sheetId, "Contact", [
    "Timestamp", "Traffic Source", "Landing Page",
    "First Name", "Last Name", "Email", "Phone", "Message",
  ]);

  const row = [
    new Date().toISOString(),
    meta.referer || "direct",
    meta.landingPage || "/contact",
    data.firstName,
    data.lastName,
    data.email,
    data.phone ?? "",
    data.message,
  ];

  await insertRowAt2(sheets, sheetId, "Contact", tabId, row);
}
