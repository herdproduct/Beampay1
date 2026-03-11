export interface Bank {
  id: string;
  name: string;
}

const INDONESIAN_BANKS: Bank[] = [
  { id: "bca", name: "BCA" },
  { id: "mandiri", name: "Mandiri" },
  { id: "bni", name: "BNI" },
  { id: "bri", name: "BRI" },
  { id: "cimb", name: "CIMB Niaga" },
  { id: "danamon", name: "Danamon" },
  { id: "permata", name: "Permata" },
  { id: "maybank", name: "Maybank Indonesia" },
  { id: "citibank", name: "CitiBank" },
  { id: "panin", name: "Panin" },
  { id: "ocbc", name: "OCBC NISP" },
  { id: "btn", name: "BTN" },
];

const VIETNAMESE_BANKS: Bank[] = [
  { id: "vietcombank", name: "Vietcombank" },
  { id: "bidv", name: "BIDV" },
  { id: "vietinbank", name: "VietinBank" },
  { id: "techcombank", name: "Techcombank" },
  { id: "sacombank", name: "Sacombank" },
  { id: "mbbank", name: "MB Bank" },
  { id: "acb", name: "ACB" },
  { id: "tpbank", name: "TPBank" },
  { id: "vpbank", name: "VPBank" },
  { id: "hdbank", name: "HDBank" },
  { id: "shb", name: "SHB" },
  { id: "eximbank", name: "Eximbank" },
];

export const TRANSFER_PURPOSES = [
  "Personal",
  "Family Support",
  "Business Payment",
  "Education",
  "Medical",
  "Rent",
  "Other",
];

export type BankCountry = "ID" | "VN";

export function getBanksForCountry(country: BankCountry): Bank[] {
  return country === "ID" ? INDONESIAN_BANKS : VIETNAMESE_BANKS;
}

export function getCurrencyForCountry(country: BankCountry): "IDR" | "VND" {
  return country === "ID" ? "IDR" : "VND";
}

export function getMinimumAmount(country: BankCountry): number {
  return country === "ID" ? 200_000 : 500_000;
}

export function getFeeRate(): number {
  return 0.01;
}
