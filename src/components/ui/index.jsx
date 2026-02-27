import { useEffect, useState } from "react";
import { MdSearch } from "react-icons/md";

// ─── SECTION TITLE ───────────────────────────────────────
export const SectionTitle = ({ title }) => (
  <div className="mb-6 mt-6">
    <h1
      style={{
        fontFamily: "Cinzel, serif",
        fontSize: 22,
        fontWeight: 700,
        color: "#111",
        letterSpacing: "0.04em",
        textTransform: "capitalize",
      }}
    >
      {title}
    </h1>
    <div
      style={{
        height: 2,
        background:
          "linear-gradient(to right, #D4820A, #F5A623 40%, transparent)",
        marginTop: 6,
      }}
    />
  </div>
);

// ─── CIRCULAR STAT CARD ──────────────────────────────────
export const StatCard = ({ icon: Icon, label, value, color = "#E85D75" }) => {
  const r = 46;
  const circ = 2 * Math.PI * r;
  const dash = circ * 0.75;
  const [animated, setAnimated] = useState(false);  // ← ADD

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        background: "#EDEDED",
        borderRadius: 14,
        padding: "40px 24px",
        display: "flex",
        alignItems: "center",
        gap: 18,
        flex: 1,
        minWidth: 200,
      }}
    >
      <div
        style={{ position: "relative", width: 110, height: 110, flexShrink: 0 }}
      >
        <svg
          width="110"
          height="110"
          viewBox="0 0 110 110"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <circle
            cx="55"
            cy="55"
            r={r}
            fill="none"
            stroke="#e0e0e0"
            strokeWidth="10"
          />
          <circle
            cx="55"
            cy="55"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={animated ? circ - dash : circ} // ← CHANGE
            transform="rotate(-90 55 55)"
            style={{ transition: "stroke-dashoffset 1.2s ease" }} // ← ADD
          />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={28} style={{ color }} />
        </div>
      </div>

      <div className="flex flex-col justify-center items-center text-center">
        <div
          className="text-sm font-medium uppercase tracking-widest text-black break-all w-full"
          style={{ fontFamily: "Cinzel, serif" }}
        >
          {label}
        </div>
        <div
          className="text-lg font-semibold text-gray-700 mt-0.5"
          style={{ fontFamily: "Lato, sans-serif" }}
        >
          {value}
        </div>
      </div>
    </div>
  );
};

// ─── SEARCH BAR ──────────────────────────────────────────
export const SearchBar = ({ value, onChange, placeholder = "Search" }) => (
  <div style={{ position: "relative", width: 280 }}>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: "100%",
        background: "#F0EBE1",
        border: "none",
        borderRadius: 8,
        padding: "10px 36px 10px 14px",
        fontSize: 13,
        color: "#444",
        outline: "none",
        fontFamily: "Lato, sans-serif",
      }}
    />
    <MdSearch
      size={20}
      style={{
        position: "absolute",
        right: 10,
        top: "50%",
        transform: "translateY(-50%)",
        color: "#aaa",
      }}
    />
  </div>
);

// ─── ACTION BUTTON ───────────────────────────────────────
export const ActionButton = ({ label, onClick }) => (
  <button
    onClick={onClick}
    style={{
      background: "#F5DFA0",
      color: "#8B6200",
      border: "1px solid #D4820A",
      borderRadius: 8,
      padding: "10px 16px",
      fontFamily: "Cinzel, serif",
      fontSize: 12,
      fontWeight: 600,
      cursor: "pointer",
      letterSpacing: "0.05em",
      textTransform: "capitalize",
      whiteSpace: "nowrap",
      transition: "opacity 0.2s",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
  >
    + {label}
  </button>
);

// ─── TABLE HEADER ────────────────────────────────────────
export const TableHeader = ({ columns }) => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: `repeat(${columns.length}, 1fr)`,
      background: "#D4820A",
      borderRadius: "10px 10px 0 0",
    }}
  >
    {columns.map((col, i) => (
      <div
        key={i}
        style={{
          padding: "12px 16px",
          color: "#fff",
          fontFamily: "Cinzel, serif",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "capitalize",
        }}
      >
        {col}
      </div>
    ))}
  </div>
);

// ─── TABLE ROW ───────────────────────────────────────────
export const TableRow = ({ cells, index }) => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: `repeat(${cells.length}, 1fr)`,
      borderBottom: "1px solid #f0f0f0",
      background: index % 2 === 0 ? "#FAFAFA" : "#F7F4EF",
    }}
  >
    {cells.map((cell, i) => (
      <div
        key={i}
        style={{
          padding: "12px 16px",
          fontSize: 13,
          color: "#555",
          fontFamily: "Lato, sans-serif",
        }}
      >
        {cell}
      </div>
    ))}
  </div>
);

// ─── EMPTY STATE ─────────────────────────────────────────
export const EmptyState = ({ message }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "60px 20px",
      fontFamily: "Cinzel, serif",
      fontSize: 16,
      fontWeight: 600,
      color: "#999",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
    }}
  >
    {message}
  </div>
);

// ─── PAGINATION ──────────────────────────────────────────
export const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}) => (
  <div
    style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 16 }}
  >
    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
      <button
        key={page}
        onClick={() => onPageChange?.(page)}
        style={{
          width: 32,
          height: 32,
          background: page === currentPage ? "#D4820A" : "#F0EBE1",
          color: page === currentPage ? "#fff" : "#555",
          borderRadius: 6,
          border: "none",
          cursor: "pointer",
          fontSize: 13,
          fontWeight: 700,
        }}
      >
        {page}
      </button>
    ))}
  </div>
);

// ─── TABS ────────────────────────────────────────────────
export const Tabs = ({ tabs, active, onChange }) => (
  <div style={{ display: "flex", gap: 24, borderBottom: "1px solid #e0e0e0" }}>
    {tabs.map((tab) => (
      <button
        key={tab}
        onClick={() => onChange(tab)}
        style={{
          paddingBottom: 8,
          fontFamily: "Cinzel, serif",
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
          border: "none",
          background: "transparent",
          color: active === tab ? "#D4820A" : "#999",
          borderBottom:
            active === tab ? "2px solid #D4820A" : "2px solid transparent",
          letterSpacing: "0.05em",
          textTransform: "capitalize",
          transition: "all 0.2s",
        }}
      >
        {tab}
      </button>
    ))}
  </div>
);

// ─── LOADING SPINNER ─────────────────────────────────────
export const Spinner = () => (
  <div
    style={{
      width: "100%",
      height: 260,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        width: 70,
        height: 70,
        background: "#111",
        borderRadius: 18,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 34,
          height: 34,
          border: "4px solid #fff",
          borderTop: "4px solid transparent",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />
    </div>

    <style>
      {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
    </style>
  </div>
);

// ─── TOAST NOTIFICATION ──────────────────────────────────
export const Toast = ({ message, type = "error" }) => {
  if (!message) return null;
  return (
    <div
      style={{
        position: "fixed",
        bottom: 30,
        left: "50%",
        transform: "translateX(-50%)",
        background: type === "success" ? "#10B981" : "#D4820A",
        color: "#fff",
        padding: "10px 24px",
        borderRadius: 10,
        fontSize: 13,
        zIndex: 1000,
        fontFamily: "Lato, sans-serif",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      }}
    >
      {message}
    </div>
  );
};
