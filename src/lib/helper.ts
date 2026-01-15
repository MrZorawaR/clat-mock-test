export function formatISTFix(dateString: string) {
  const d = new Date(dateString);

  // subtract 5 hours 30 minutes from the timestamp
  d.setHours(d.getHours() - 5);
  d.setMinutes(d.getMinutes() - 30);

  return d.toLocaleString();
}
