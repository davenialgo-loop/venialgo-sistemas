"use client";

export default function BodyEvents({ children }: { children: React.ReactNode }) {
  return (
    <body
      className="font-sans antialiased"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => {
        if ((e.target as HTMLElement).tagName === "IMG") e.preventDefault();
      }}
    >
      {children}
    </body>
  );
}
