import { statement } from "@/content/site";

export function Statement() {
  return (
    <section className="bg-porcelain">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-6 py-24 md:px-10 md:py-36 lg:grid-cols-12">
        <p className="display text-[clamp(2rem,4.2vw,3.75rem)] text-foreground lg:col-span-8">{statement.text}</p>
        <p className="self-end text-base leading-[1.8] text-muted lg:col-span-3 lg:col-start-10">{statement.aside}</p>
      </div>
    </section>
  );
}
