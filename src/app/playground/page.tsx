import type { Metadata } from "next";
import { FigmaPlayground } from "@/components/playground/FigmaPlayground";
import { APP_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `${APP_NAME} App Wireframe & Interactive Playground`,
  description: `Interactive Figma-style wireframe, flow diagram, and live clickable prototype for the ${APP_NAME} mobile app — Home, Calendar, Finance (Savings, Accounts, Transactions, Bills), Tasks, and Settings.`,
};

export default function PlaygroundPage() {
  return <FigmaPlayground />;
}
