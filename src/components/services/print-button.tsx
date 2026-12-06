"use client";

type PrintButtonProps = {
  className?: string;
  children: React.ReactNode;
};

export function PrintButton({ className, children }: PrintButtonProps) {
  return (
    <button className={className} type="button" onClick={() => window.print()}>
      {children}
    </button>
  );
}
