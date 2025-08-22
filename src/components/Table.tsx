import React from "react";

export interface TableColumn<T> {
  key: keyof T;
  header: string;
  render?: (value: unknown, row: T) => React.ReactNode;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  rowClassName?: (row: T, idx: number) => string;
}

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

function Table<T extends object>({
  columns,
  data,
  rowClassName,
}: TableProps<T>) {
  return (
    <table className="min-w-full bg-[#181F2A] text-[#F3F4F6] text-base">
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={String(col.key)}
              className="text-left px-6 py-4 font-semibold text-base border-b border-[#2C3442]"
            >
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr
            key={idx}
            className={classNames(
              idx % 2 === 1 ? "bg-[#202736]" : "",
              rowClassName ? rowClassName(row, idx) : ""
            )}
          >
            {columns.map((col) => (
              <td
                key={String(col.key)}
                className="px-6 py-4 text-base border-b border-[#2C3442]"
              >
                {col.render
                  ? col.render(row[col.key], row)
                  : (row[col.key] as React.ReactNode)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;
