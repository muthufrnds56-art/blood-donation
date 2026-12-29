import React from "react";

const FormField = ({ label, type = "text", value, onChange, options, required, placeholder, min }) => {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-ink/80">{label}</span>
      {type === "select" ? (
        <select
          value={value}
          onChange={onChange}
          required={required}
          className="border border-line rounded-sm px-3 py-2 bg-paper focus:outline-none focus:ring-2 focus:ring-crimson"
        >
          <option value="" disabled>
            Select {label.toLowerCase()}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          rows={4}
          className="border border-line rounded-sm px-3 py-2 bg-paper focus:outline-none focus:ring-2 focus:ring-crimson"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          min={min}
          className="border border-line rounded-sm px-3 py-2 bg-paper focus:outline-none focus:ring-2 focus:ring-crimson"
        />
      )}
    </label>
  );
};

export default FormField;
