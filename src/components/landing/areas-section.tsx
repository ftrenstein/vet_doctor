import Link from "next/link";
import { MapPin } from "lucide-react";

import { cities } from "@/data/cities";

export function AreasSection() {
    return (
        <section id="areas" className="px-4 py-12 sm:py-16">
            <div className="mx-auto w-full max-w-6xl space-y-7">
                <h2 className="text-3xl font-extrabold tracking-tight text-[#1d2822] sm:text-4xl">
                    Куда выезжаю
                </h2>

                <div className="flex flex-wrap gap-3">
                    {cities.map((city) => (
                        <Link
                            key={city.slug}
                            href={`/${city.slug}`}
                            className="inline-flex items-center gap-2 rounded-full border border-[#3f6653]/25 bg-white px-4 py-2 text-sm font-semibold text-[#1f2a24] transition-colors hover:border-[#3f6653]"
                        >
                            <MapPin className="size-4 text-[#35624d]" />
                            {city.h1}
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
