export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(" ");
}

export function randomNeonColor(): string {
  const colors = [
    "#f967fb", // neon pink
    "#6958d5", // neon purple
    "#00d9ff", // neon blue
    "#53bc28", // neon green
    "#ff008a", // accent pink
    "#60aed5", // accent blue
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}
