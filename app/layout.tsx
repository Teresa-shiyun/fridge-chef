import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FridgeChef — Student Budget Meal Planner",
  description:
    "Turn the ingredients in your fridge into recipes, shopping lists and a £25/week meal plan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
