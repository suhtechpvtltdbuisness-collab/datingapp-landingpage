import Image from "next/image";

/** The same composed artwork is used on every screen size and in both themes. */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto mt-5 aspect-[1200/895] w-full max-w-[560px] overflow-hidden rounded-[32px] lg:mt-0 lg:max-w-none">
      <Image src="/design/hero-light.jpg" alt="Two Vellora profiles: it starts with a connection" fill priority sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
    </div>
  );
}
