export const formatPKR = (n: number) =>
  "₨ " + new Intl.NumberFormat("en-PK").format(Math.round(n));

export const PK_CITIES = [
  "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad",
  "Multan", "Peshawar", "Quetta", "Sialkot", "Gujranwala", "Hyderabad", "Bahawalpur",
];

export const WHATSAPP_NUMBER = "923001234567"; // change to your real number

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
