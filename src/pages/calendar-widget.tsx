import { ArrowLeft, Copy01 } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { CalendarWidget } from "@/components/widgets/calendar-widget";
export const CalendarWidgetPage = () => {
    const copyEmbedUrl = () => {
        const url = `${window.location.origin}/widgets/calendar`;
        navigator.clipboard.writeText(url);
        // You could add a toast notification here
    };
    return (
        <div className="min-h-dvh bg-secondary">
            {/* Header - only show when not in embedded mode */}
            {!window.location.search.includes('embed=true') && (
                <div className="border-b border-secondary bg-primary px-4 py-3">
                    <div className="mx-auto flex max-w-4xl items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Button
                                href="/"
                                color="tertiary"
                                size="sm"
                                iconLeading={ArrowLeft}
                            />
                            <h1 className="text-lg font-semibold text-primary">Calendar Widget</h1>
                        </div>
                        <Button
                            color="secondary"
                            size="sm"
                            iconLeading={Copy01}
                            onClick={copyEmbedUrl}
                        >
                            Copy Embed URL
                        </Button>
                    </div>
                </div>
            )}
            {/* Widget container */}
            <div className="flex min-h-0 flex-1 items-center justify-center p-4">
                <CalendarWidget />
            </div>
            {/* Instructions - only show when not in embedded mode */}
            {!window.location.search.includes('embed=true') && (
                <div className="border-t border-secondary bg-primary px-4 py-6">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="mb-2 text-lg font-semibold text-primary">How to embed in Notion</h2>
                        <p className="mb-4 text-tertiary">
                            Copy the embed URL above and paste it into a Notion page using the /embed command.
                        </p>
                        <div className="rounded-lg bg-secondary p-4">
                            <code className="text-sm text-secondary">
                                {window.location.origin}/widgets/calendar?embed=true
                            </code>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};