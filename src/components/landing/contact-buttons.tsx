import { MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ContactButtonsProps {
    phoneHref: string;
    maxHref: string;
    whatsappHref: string;
    phoneLabel?: string;
    className?: string;
    large?: boolean;
}

export function ContactButtons({
    phoneHref,
    maxHref,
    whatsappHref,
    phoneLabel = "Позвонить",
    className,
    large = true,
}: ContactButtonsProps) {
    const size = large ? "xl" : "lg";

    return (
        <div className={cn("grid gap-3 sm:flex sm:flex-wrap", className)}>
            <Button asChild variant="max" size={size}>
                <a href={maxHref} target="_blank" rel="noreferrer">
                    <MessageCircle className="mr-2 size-5" />
                    Написать в MAX
                </a>
            </Button>
            <Button asChild variant="whatsapp" size={size}>
                <a href={whatsappHref} target="_blank" rel="noreferrer">
                    <MessageCircle className="mr-2 size-5" />
                    Написать в WhatsApp
                </a>
            </Button>
            <Button asChild variant="soft" size={size}>
                <a href={phoneHref}>
                    <Phone className="mr-2 size-5" />
                    {phoneLabel}
                </a>
            </Button>
        </div>
    );
}
