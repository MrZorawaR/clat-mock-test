"use client";

import * as React from "react";
import { subDays } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";

type Range = {
    from: Date | undefined;
    to: Date | undefined;
};

// --- FIX: Strip Time Completely (prevents UTC shift)
function stripTime(date: Date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0); // forces 00:00:00 local time
    return d;
}

export default function DateRangePicker({
    value,
    onChange,
}: {
    value: Range;
    onChange: (range: Range) => void;
}) {
    const today = stripTime(new Date());

    const presets = [
        {
            label: "Today",
            range: { from: today, to: today },
        },
        {
            label: "Yesterday",
            range: {
                from: stripTime(subDays(today, 1)),
                to: stripTime(subDays(today, 1)),
            },
        },
        {
            label: "Last 7 Days",
            range: {
                from: stripTime(subDays(today, 6)),
                to: today,
            },
        },
        {
            label: "Last 30 Days",
            range: {
                from: stripTime(subDays(today, 29)),
                to: today,
            },
        },
        {
            label: "Last 60 Days",
            range: {
                from: stripTime(subDays(today, 59)),
                to: today,
            },
        },
        {
            label: "Last 90 Days",
            range: {
                from: stripTime(subDays(today, 89)),
                to: today,
            },
        },
    ];

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline" className="md:w-[250px] justify-between">
                    {value.from ? (
                        value.to ? (
                            `${value.from.toLocaleDateString()} — ${value.to.toLocaleDateString()}`
                        ) : (
                            value.from.toLocaleDateString()
                        )
                    ) : (
                        <span>Select Date Range</span>
                    )}
                </Button>
            </PopoverTrigger>

            <PopoverContent className="flex gap-4 p-4 w-max" align="start">
                {/* LEFT PRESET MENU */}
                <div className="flex flex-col gap-2 w-36 pr-3 border-r">
                    {presets.map((p, i) => (
                        <Button
                            key={i}
                            variant="ghost"
                            className={`justify-start ${value.from?.toDateString() === p.range.from.toDateString() &&
                                    value.to?.toDateString() === p.range.to.toDateString()
                                    ? "bg-blue-600 text-white"
                                    : ""
                                }`}
                            onClick={() => onChange(p.range)}
                        >
                            {p.label}
                        </Button>
                    ))}

                    <Button
                        variant="outline"
                        onClick={() => onChange({ from: undefined, to: undefined })}
                    >
                        Reset
                    </Button>
                </div>

                {/* RIGHT CALENDAR */}
                <Calendar
                    mode="range"
                    numberOfMonths={2}
                    selected={value}
                    onSelect={(range: any) =>
                        range &&
                        onChange({
                            from: range.from ? stripTime(range.from) : undefined,
                            to: range.to ? stripTime(range.to) : undefined,
                        })
                    }
                />
            </PopoverContent>
        </Popover>
    );
}
