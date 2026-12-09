export function apiToInputDate(value: string) {
  return value.split("-").reverse().join("-");
}
export function inputToApiDate(value: string) {
  return value.split("-").reverse().join("-");
}
export function presentDate(value: string) {
  const [year, month, day] = apiToInputDate(value).split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}
