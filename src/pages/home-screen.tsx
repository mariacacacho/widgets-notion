import { Calendar } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
interface Widget {
    id: string;
    name: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    path: string;
}
const widgets: Widget[] = [
    {
        id: "calendar",
        name: "Calendar",
        description: "A beautiful calendar widget for displaying dates and events",
        icon: Calendar,
        path: "/widgets/calendar",
    },
];
export const HomeScreen = () => {
    return (
        <div className="min-h-dvh bg-primary px-4 py-8">
            <div className="mx-auto max-w-4xl">
                <div className="mb-8 text-center">
                    <h1 className="text-display-lg font-bold text-primary">Notion Widgets</h1>
                    <p className="mt-4 text-xl text-secondary">
                        Beautiful widgets you can embed into your Notion pages
                    </p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {widgets.map((widget) => {
                        const IconComponent = widget.icon;
                        return (
                            <div
                                key={widget.id}
                                className="rounded-lg border border-secondary bg-primary p-6 shadow-sm transition-shadow hover:shadow-md"
                            >
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex size-12 items-center justify-center rounded-lg bg-brand-50">
                                        <IconComponent className="size-6 text-brand-600" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-primary">{widget.name}</h3>
                                </div>
                                <p className="mb-4 text-tertiary">{widget.description}</p>
                                <div className="flex gap-2">
                                    <Button
                                        href={widget.path}
                                        color="primary"
                                        size="sm"
                                        className="flex-1"
                                    >
                                        View Widget
                                    </Button>
                                    <Button
                                        color="secondary"
                                        size="sm"
                                        onClick={() => {
                                            const url = `${window.location.origin}${widget.path}`;
                                            navigator.clipboard.writeText(url);
                                        }}
                                    >
                                        Copy URL
                                    </Button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
