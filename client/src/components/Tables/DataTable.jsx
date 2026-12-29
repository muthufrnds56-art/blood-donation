import React from "react";

/**
 * Simple generic table.
 * columns: [{ key, label, render?(row) }]
 */
const DataTable = ({ columns, rows, emptyText = "No records found." }) => {
  if (!rows || rows.length === 0) {
    return <p className="text-sm text-ink/50 py-8 text-center">{emptyText}</p>;
  }

  return (
    <div className="overflow-x-auto card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line bg-crimson-tint/40">
            {columns.map((col) => (
              <th key={col.key} className="text-left px-4 py-3 font-medium text-ink/70 eyebrow">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row._id || i} className="border-b border-line last:border-0">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
