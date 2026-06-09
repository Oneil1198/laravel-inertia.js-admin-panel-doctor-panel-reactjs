import { Link } from "@inertiajs/react";

export default function Pagination({ links, meta }) {
  if (!links || links.length <= 3) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 border-t">
      {/* LEFT: Showing text */}
      <div className="pb-3 sm:pb-0">
        <div className="block text-sm font-medium text-gray-500 dark:text-gray-400">
        {meta?.from ? (
          <>Showing <span className="text-gray-800 dark:text-white/90">{meta.from}</span> to{" "}
          <span className="text-gray-800 dark:text-white/90">{meta.to}</span> of{" "}
          <span className="text-gray-800 dark:text-white/90">{meta.total}</span></>
        ) : (
          "No results found"
        )}
      </div>
      </div>

      {/* RIGHT: Pagination links */}
      <div className="flex flex-wrap gap-1">
        {links.map((link, index) => (
          <Link
            key={index}
            href={link.url || ""}
            preserveState
            preserveScroll
            className={`px-3 py-1 rounded text-sm transition ${
              link.active
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            } ${!link.url && "opacity-50 pointer-events-none"}`}
            dangerouslySetInnerHTML={{ __html: link.label }}
          />
        ))}
      </div>
    </div>
  );
}
