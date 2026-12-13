import { isPromoOff } from "@/lib/promoDiscount";
import { promoDay, type PublicPromo } from "@/lib/promos";

/**
 * A note above a price list while a promotion that takes money off runs,
 * so nobody mistakes the listed prices for sale prices.
 */
export function SaleNote({
  promos,
  className = "",
}: {
  promos: PublicPromo[];
  className?: string;
}) {
  const sales = promos.filter((p) => isPromoOff(p.off));
  if (sales.length === 0) return null;
  return (
    <div
      role="note"
      className={`max-w-3xl rounded-card border-2 border-berry bg-white px-4 py-3 ${className}`}
    >
      {sales.map((p) => (
        <p key={p.id}>
          <strong>{p.headline}.</strong> {p.body ? `${p.body} ` : ""}
          The prices on this page are before the discount.
          {p.body.includes(promoDay(p.ends))
            ? ""
            : ` Ends ${promoDay(p.ends)}.`}
        </p>
      ))}
    </div>
  );
}
