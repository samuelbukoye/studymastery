import React, { useState } from "react";

interface PurposeItem {
  id: string;
  title: string;
  label: string;
  accent: string;
  badgeBg: string;
  summary: string;
  examples: string[];
  image: string;
}

const ITEMS: PurposeItem[] = [
  {
    id: "general-purpose",
    title: "General-Purpose Computers",
    label: "Many tasks with different programs",
    accent: "#38bdf8",
    badgeBg: "rgba(56, 189, 248, 0.16)",
    summary:
      "Designed to perform a wide variety of tasks when loaded with different programs—flexible and adaptable for schoolwork, browsing, coding, and media.",
    examples: ["Laptops", "Desktops", "Smartphones", "Tablets"],
    image: "/images/purpose/general-purpose.svg",
  },
  {
    id: "special-purpose",
    title: "Special-Purpose Computers",
    label: "One specific or dedicated task",
    accent: "#f59e0b",
    badgeBg: "rgba(245, 158, 11, 0.16)",
    summary:
      "Built to perform one specific or dedicated task efficiently—reliable and focused on a single job.",
    examples: [
      "ATMs",
      "Traffic light controllers",
      "Digital thermometers",
      "Washing machine controllers",
      "Car ABS / engine control units",
    ],
    image: "/images/purpose/special-purpose.svg",
  },
];

export default function ComputerPurposeDiagram({ note }: { note?: { id?: string; topic?: string } }) {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const active = ITEMS[selectedIdx] ?? ITEMS[0];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.85rem",
        padding: "0.95rem",
        borderRadius: "14px",
        background: "#0b1220",
        border: "1px solid rgba(148, 163, 184, 0.25)",
        color: "#f8fafc",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.5rem",
        }}
      >
        <div style={{ fontSize: "1rem", fontWeight: 800 }}>
          {note?.topic ?? "Classification of Computers by Purpose"}
        </div>
        <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
          {ITEMS.map((item, idx) => {
            const isActive = idx === selectedIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                style={{
                  padding: "0.4rem 0.75rem",
                  borderRadius: "8px",
                  border: `1.5px solid ${isActive ? item.accent : "rgba(148, 163, 184, 0.3)"}`,
                  background: isActive ? item.badgeBg : "#111827",
                  color: "#ffffff",
                  fontSize: "0.84rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {item.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stacked vertical structure matching Lesson 1: full-width illustration first, details below */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.85rem",
          padding: "0.9rem",
          borderRadius: "12px",
          background: "#111827",
          border: `1.5px solid ${active.accent}`,
        }}
      >
        <div
          style={{
            width: "100%",
            background: "#0f172a",
            borderRadius: "10px",
            padding: "0.5rem",
            border: "1px solid rgba(148, 163, 184, 0.2)",
            boxSizing: "border-box",
          }}
        >
          <img
            src={active.image}
            alt={active.title}
            style={{
              width: "100%",
              maxHeight: "360px",
              objectFit: "contain",
              display: "block",
              borderRadius: "8px",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          <div style={{ fontSize: "0.8rem", fontWeight: 800, color: active.accent }}>{active.label}</div>
          <div style={{ fontSize: "1.1rem", fontWeight: 800 }}>{active.title}</div>
          <p style={{ margin: 0, fontSize: "0.92rem", color: "#e2e8f0", lineHeight: 1.5 }}>{active.summary}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.25rem" }}>
            {active.examples.map((ex) => (
              <span
                key={ex}
                style={{
                  padding: "0.25rem 0.6rem",
                  borderRadius: "6px",
                  background: "#1e293b",
                  border: `1px solid ${active.accent}`,
                  color: "#ffffff",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                }}
              >
                {ex}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
