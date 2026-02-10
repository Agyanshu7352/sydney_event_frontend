import * as React from 'react';
import { cn } from '@/lib/utils';

interface DropdownMenuProps {
    children: React.ReactNode;
}

interface DropdownMenuTriggerProps {
    children: React.ReactNode;
    className?: string;
}

interface DropdownMenuContentProps {
    children: React.ReactNode;
    className?: string;
    align?: 'left' | 'right';
}

interface DropdownMenuItemProps {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
}

const DropdownMenuContext = React.createContext<{
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}>({
    isOpen: false,
    setIsOpen: () => { },
});

export function DropdownMenu({ children }: DropdownMenuProps) {
    const [isOpen, setIsOpen] = React.useState(false);
    const dropdownRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    return (
        <DropdownMenuContext.Provider value={{ isOpen, setIsOpen }}>
            <div ref={dropdownRef} className="relative">
                {children}
            </div>
        </DropdownMenuContext.Provider>
    );
}

export function DropdownMenuTrigger({ children, className }: DropdownMenuTriggerProps) {
    const { isOpen, setIsOpen } = React.useContext(DropdownMenuContext);

    return (
        <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn('outline-none', className)}
            type="button"
        >
            {children}
        </button>
    );
}

export function DropdownMenuContent({ children, className, align = 'right' }: DropdownMenuContentProps) {
    const { isOpen } = React.useContext(DropdownMenuContext);

    if (!isOpen) return null;

    return (
        <div
            className={cn(
                'absolute top-full mt-2 min-w-[200px] rounded-lg border border-gray-200 bg-white shadow-lg z-50 py-1',
                align === 'right' ? 'right-0' : 'left-0',
                className
            )}
        >
            {children}
        </div>
    );
}

export function DropdownMenuItem({ children, onClick, className }: DropdownMenuItemProps) {
    const { setIsOpen } = React.useContext(DropdownMenuContext);

    const handleClick = () => {
        onClick?.();
        setIsOpen(false);
    };

    return (
        <button
            onClick={handleClick}
            className={cn(
                'w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors flex items-center gap-2',
                className
            )}
            type="button"
        >
            {children}
        </button>
    );
}

export function DropdownMenuSeparator() {
    return <div className="h-px bg-gray-200 my-1" />;
}
