import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  ease?: string;
  once?: boolean;
  trigger?: "self" | "parent";
  stagger?: number;
  splitText?: boolean;
}

export function Reveal({ children, className }: RevealProps) {
  return <div className={cn(className)}>{children}</div>;
}

interface RevealGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}

export function RevealGroup({ children, className }: RevealGroupProps) {
  return <div className={cn(className)}>{children}</div>;
}

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}

export function TextReveal({ children, className }: TextRevealProps) {
  return <div className={cn(className)}>{children}</div>;
}
