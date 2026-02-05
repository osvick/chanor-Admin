import React from "react";

export interface TableMenu<T> {
  label: string;
  onClick: (row: T) => void;
}

export interface TableColumn<T> {
  key: string;
  label: string;
  render?: (row: T) => React.ReactNode;
}

export interface TableRow<T> {
  id: string;
  data: T;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  rows: TableRow<T>[];
  onRowClick?: (id: string) => void;
  menus?: TableMenu<T>[];
}

export default function Table<T>({ 
  columns, 
  rows, 
  onRowClick, 
  menus 
}: TableProps<T>) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead>
          <tr className="bg-gray-50/80 border-b border-gray-100">
            {columns.map((col) => (
              <th 
                key={col.key} 
                className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider"
              >
                {col.label}
              </th>
            ))}
            {menus && menus.length > 0 && (
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50 bg-white">
          {rows.map((row) => (
            <tr 
              key={row.id} 
              onClick={() => onRowClick?.(row.id)}
              className="hover:bg-blue-50/30 transition-colors cursor-pointer group"
            >
              {columns.map((col) => (
                <td 
                  key={col.key} 
                  className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap"
                >
                  {col.render ? col.render(row.data) : (row.data as any)[col.key]}
                </td>
              ))}

              {menus && menus.length > 0 && (
                <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex justify-end gap-3">
                    {menus.map((menu, index) => (
                      <button
                        key={index}
                        onClick={() => menu.onClick(row.data)}
                        className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        {menu.label}
                      </button>
                    ))}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}