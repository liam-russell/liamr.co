import MapButton from './map-button';
import ThemeToggle from './theme-toggle';

export default function SiteFooter() {
    return (
        <footer className="mt-[72px] flex flex-wrap items-center justify-between gap-3.5 border-t border-border pt-5">
            <MapButton variant="footer" />
            <div className="flex items-center gap-4">
                <a href="/llms.txt" className="text-sm font-semibold text-muted transition-colors hover:text-foreground">
                    For AI agents
                </a>
                <ThemeToggle />
            </div>
        </footer>
    );
}
