import type { Metadata } from "next";
import { FigmaPlayground } from "@/components/playground/FigmaPlayground";

export const metadata: Metadata = {
  title: "Agila App Wireframe & Interactive Playground",
  description:
    "Interactive Figma-style wireframe, flow diagram, and live clickable prototype for the Agila mobile app — Home, Calendar, Finance (Savings, Accounts, Transactions, Bills), Tasks, and Settings.",
};

export default function PlaygroundPage() {
  return <FigmaPlayground />;
}
