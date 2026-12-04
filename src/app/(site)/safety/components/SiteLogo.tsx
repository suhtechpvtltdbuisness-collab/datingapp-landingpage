import Image from "next/image";
import { brand } from "../theme";

export default function SiteLogo() {
  return (
    <span className="flex shrink-0 items-center gap-2">
      <Image src={brand.emblem} alt="" width={32} height={32} priority className="h-8 w-8 rounded-full" />
      <span className="font-serif text-[26px] font-medium leading-none text-v-ink">{brand.name}</span>
    </span>
  );
}
