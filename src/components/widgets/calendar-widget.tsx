import { ChevronLeft, ChevronRight } from "@untitledui/icons";
import { useState } from "react";
import { Button } from "@/components/base/buttons/button";

interface CalendarWidgetProps {
    className?: string;
}

export const CalendarWidget = ({ className }: CalendarWidgetProps) => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const today = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    // Get first day of month and number of days in month
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDayOfMonth.getDate();
    const startingDayOfWeek = firstDayOfMonth.getDay();

    // Get month name
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // Generate calendar days
    const calendarDays = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
        calendarDays.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        calendarDays.push(day);
    }

    const navigateMonth = (direction: 'prev' | 'next') => {
        const newDate = new Date(currentDate);
        if (direction === 'prev') {
            newDate.setMonth(currentDate.getMonth() - 1);
        } else {
            newDate.setMonth(currentDate.getMonth() + 1);
        }
        setCurrentDate(newDate);
    };

    const isToday = (day: number) => {
        return (
            day === today.getDate() &&
            currentMonth === today.getMonth() &&
            currentYear === today.getFullYear()
        );
    };

    return (
        <div className={`w-full max-w-sm rounded-lg border border-secondary bg-primary p-4 shadow-sm ${className}`}>
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-primary">
                    {monthNames[currentMonth]} {currentYear}
                </h2>
                <div className="flex gap-1">
                    <Button
                        color="tertiary"
                        size="sm"
                        iconLeading={ChevronLeft}
                        onClick={() => navigateMonth('prev')}
                        className="size-8"
                    />
                    <Button
                        color="tertiary"
                        size="sm"
                        iconLeading={ChevronRight}
                        onClick={() => navigateMonth('next')}
                        className="size-8"
                    />
                </div>
            </div>

            {/* Day names */}
            <div className="mb-2 grid grid-cols-7 gap-1">
                {dayNames.map((day) => (
                    <div
                        key={day}
                        className="p-2 text-center text-sm font-medium text-tertiary"
                    >
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, index) => (
                    <div
                        key={index}
                        className={`
                            flex h-10 w-10 items-center justify-center rounded-md text-sm
                            ${day === null ? '' : 'cursor-pointer hover:bg-secondary'}
                            ${isToday(day as number) ? 'bg-brand-500 text-white font-semibold' : 'text-primary'}
                        `}
                    >
                        {day}
                    </div>
                ))}
            </div>
        </div>
    );
};