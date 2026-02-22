import { cn } from "@/lib/utils";
import type { ProductSpecifications } from "@/types/product";

interface ProductSpecsTableProps {
  specifications: ProductSpecifications;
  className?: string;
}

function formatSpecKey(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

export function ProductSpecsTable({
  specifications,
  className,
}: ProductSpecsTableProps) {
  const entries = Object.entries(specifications).filter(
    ([, value]) => value !== undefined
  );

  if (entries.length === 0) return null;

  return (
    <div
      className={cn(
        "rounded-2xl overflow-hidden glass-panel",
        className
      )}
    >
      <table className="w-full" role="table">
        <thead className="sr-only">
          <tr>
            <th>Property</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(([key, value], i) => (
            <tr
              key={key}
              className={cn(
                "border-b border-[rgba(0,0,0,0.06)] last:border-b-0",
                i % 2 === 1 && "bg-[rgba(0,0,0,0.02)]"
              )}
            >
              <td className="px-4 py-2.5 md:px-5 md:py-3.5 text-sm text-text-muted font-medium md:w-[40%] block md:table-cell">
                {formatSpecKey(key)}
              </td>
              <td className="px-4 pb-3 md:px-5 md:py-3.5 text-sm font-semibold text-text-primary block md:table-cell">
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
