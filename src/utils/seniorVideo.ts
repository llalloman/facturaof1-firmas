export function requiresSeniorVideo(birthDate?: string, today = new Date()): boolean {
  if (!birthDate) return false;
  const [year, month, day] = birthDate.split('-').map(Number);
  if (!year || !month || !day) return false;
  const age = today.getFullYear() - year
    - (today.getMonth() + 1 < month || (today.getMonth() + 1 === month && today.getDate() < day) ? 1 : 0);
  return age > 64;
}
