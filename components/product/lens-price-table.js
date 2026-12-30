import { formatDiopter } from "@/lib/store/prescription";
import { formatNumber } from "@/lib/format";

const limit = (r) => `${formatDiopter(-r.minus)} / ${formatDiopter(r.plus)}`;

/**
 * Lens price by power: SPH ranges down, CYL across, the full pair price in each
 * cell (not the surcharge, so nobody has to add numbers up). The cell that sets
 * the price is filled; R and L mark where each eye falls.
 */
export default function LensPriceTable({ grid, quote }) {
  const { right, left } = quote.eyes;
  const at = (eye, r, c) => eye && eye.row === r && eye.col === c;

  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
      <table className="w-full table-fixed border-collapse text-center tabular-nums">
        <caption className="px-4 pb-3 pt-4 text-left">
          <span className="block text-[15px] font-semibold">Lens price by power</span>
          <span className="mt-0.5 block text-[13.5px] text-ink-2">In ৳, for both lenses. The stronger eye sets the price.</span>
        </caption>
        <thead className="text-[13px] text-ink-2">
          <tr className="border-t border-line">
            <th scope="col" rowSpan={2} className="w-[39%] py-2 pl-4 text-left align-bottom font-medium">
              SPH up to
            </th>
            <th scope="colgroup" colSpan={grid.cols.length} className="px-1 pt-2 font-medium">
              CYL up to
            </th>
          </tr>
          <tr>
            {grid.cols.map((c) => (
              <th key={c} scope="col" className="px-1 pb-2 font-medium text-ink">
                {c.toFixed(2)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.rows.map((r, ri) => (
            <tr key={r.minus} className="border-t border-line">
              <th scope="row" className="whitespace-nowrap py-2.5 pl-4 text-left text-[13.5px] font-medium">
                {limit(r)}
                <span className="block text-[12.5px] font-normal text-muted">{r.index} index</span>
              </th>
              {grid.cols.map((c, ci) => {
                const add = grid.cells[ri][ci];
                const r1 = at(right, ri, ci);
                const l1 = at(left, ri, ci);
                const lead = at(quote.lead, ri, ci);
                return (
                  <td key={c} className="p-1 text-[14px]">
                    <span
                      className={`flex min-h-11 flex-col items-center justify-center rounded-lg px-0.5 py-1 leading-tight ${
                        lead ? "bg-forest font-semibold text-ivory" : r1 || l1 ? "bg-mint-200 font-medium" : add == null ? "text-muted" : ""
                      }`}
                    >
                      {add == null ? "Ask us" : formatNumber(quote.base + add)}
                      {(r1 || l1) && (
                        <span className="mt-0.5 text-[11.5px] font-medium">
                          {r1 && l1 ? "Both eyes" : r1 ? "Right" : "Left"}
                        </span>
                      )}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
