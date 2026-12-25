import { useSmooth } from "../../hooks/useSmooth.ts";

const Most = 20;

function SoldProduct({ name, count }: { name: string; count: number }) {
  const shown = useSmooth(count);

  return (
    <li className="grid grid-cols-[82px_minmax(0,1fr)_24px] items-center gap-2.5">
      {name}
      <span
        style={{ scale: `${shown / Most} 1` }}
        className="h-2.5 origin-left bg-ink"
      />
      <b className="text-right">{Math.round(shown)}</b>
    </li>
  );
}

export default SoldProduct;
