import { google } from "googleapis";
import { config } from "../config/env.js";

let sheets = null;


export function getSheets() {
  if (!sheets) {
    const auth = new google.auth.GoogleAuth({
      credentials: JSON.parse(config.googleServiceAccountJson),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    sheets = google.sheets({ version: "v4", auth });
  }
  return sheets;
}