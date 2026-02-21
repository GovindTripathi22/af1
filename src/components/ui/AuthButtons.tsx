"use client";

import { User } from "lucide-react";

export function AuthButtons() {
    return (
        <button className="text-white flex items-center gap-2 hover:text-primary transition-colors p-2 hidden sm:block">
            <User className="w-5 h-5" />
        </button>
    );
}
