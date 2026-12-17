import type { Metadata } from "next";
import { Manrope } from "next/font/google";

import "./globals.css";

const manrope = Manrope({
    variable: "--font-manrope",
    subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://vet-doctor-24.ru"),
    title: {
        default: "Ветеринар на дом в Москве и МО — выезд 24/7 | vet-doctor-24.ru",
        template: "%s | Ветеринар на дом",
    },
    description:
        "Ветеринарный врач высшей категории с выездом на дом по Москве и Московской области. 30+ лет практики. Осмотр, лечение, вакцинация, хирургия. Звоните: 8 (903) 729-81-33.",
    keywords: [
        "ветеринар на дом",
        "вызов ветеринара на дом",
        "ветеринар Москва",
        "ветеринар МО",
        "ветеринар выезд",
        "ветеринар 24/7",
    ],
    alternates: {
        canonical: "https://vet-doctor-24.ru",
    },
    openGraph: {
        title: "Ветеринар на дом в Москве и МО — выезд 24/7",
        description:
            "Ветеринарный врач высшей категории с выездом на дом. 30+ лет практики. Осмотр, лечение, вакцинация, хирургия.",
        url: "https://vet-doctor-24.ru",
        siteName: "Ветеринар на дом — vet-doctor-24.ru",
        locale: "ru_RU",
        type: "website",
    },
    robots: {
        index: true,
        follow: true,
    },
};

const schemaOrg = {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    name: "Ветеринар на дом — Геннадий Иванович",
    url: "https://vet-doctor-24.ru",
    telephone: "+79037298133",
    email: "pilatera@mail.ru",
    description:
        "Ветеринарный врач высшей категории с выездом на дом по Москве и Московской области. 30+ лет практики.",
    areaServed: [
        { "@type": "City", name: "Москва" },
        { "@type": "City", name: "Подольск" },
        { "@type": "City", name: "Одинцово" },
        { "@type": "City", name: "Наро-Фоминск" },
        { "@type": "City", name: "Чехов" },
        { "@type": "City", name: "Апрелевка" },
    ],
    serviceType: [
        "Осмотр и диагностика",
        "Вакцинация",
        "Лечение",
        "Хирургия",
        "Выезд на дом",
        "Онлайн-консультация",
    ],
    priceRange: "₽₽",
    availableLanguage: "Russian",
    makesOffer: [
        { "@type": "Offer", name: "Осмотр и консультация", price: "1500", priceCurrency: "RUB" },
        { "@type": "Offer", name: "Вакцинация", price: "2500", priceCurrency: "RUB" },
        { "@type": "Offer", name: "Выезд на дом", price: "1200", priceCurrency: "RUB" },
    ],
    sameAs: [
        "https://max.ru/u/f9LHodD0cOIWMMExOuDMjA3lvzjDke__9R9fROthC3qB1ZDv-qnqqmCT-vs",
        "https://wa.me/79037298133",
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ru" className={`${manrope.variable} h-full antialiased`}>
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
                />
            </head>
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}
