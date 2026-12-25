import { clinic } from "./clinic";

export type Appointment = {
  name: string;
  email: string;
  phone: string;
  treatment: string;
  date: string;
  time: string;
};
export function localDate(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
export function dateError(value: string) {
  if (!value || value < localDate()) return "Choose today or a future date.";
  const date = new Date(value + "T12:00:00");
  if (Number.isNaN(date.getTime()) || localDate(date) !== value)
    return "Enter a valid date.";
  if (!clinic.contact.openDays.includes(date.getDay()))
    return "Choose a day during clinic opening hours.";
  return "";
}
// Integration boundary. Replace this adapter with a call to your secure server.
export async function requestAppointment(request: Appointment) {
  if (dateError(request.date) || !clinic.contact.times.includes(request.time))
    throw new Error("Choose an available day and time.");
  await new Promise((resolve) => setTimeout(resolve, 650));
  return { simulated: true } as const;
}
