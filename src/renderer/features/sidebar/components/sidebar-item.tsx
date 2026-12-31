import clsx from 'clsx';
import { memo } from 'react';
import { Link, LinkProps, useLocation } from 'react-router';

import styles from './sidebar-item.module.css';

import { Button, ButtonProps } from '/@/shared/components/button/button';

interface SidebarItemProps extends Omit<ButtonProps, 'component' | 'ref'> {
    to?: LinkProps['to'];
}

export const SidebarItem = ({ children, className, to, ...props }: SidebarItemProps) => {
    const location = useLocation();
    const toPath = typeof to === 'string' ? to : to?.pathname || '';
    const isActive = to ? location.pathname === toPath : false;

    const handleLinkDragStart = (e: React.DragEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const common = {
        className: clsx(
            {
                [styles.active]: isActive,
                [styles.disabled]: props.disabled,
                [styles.link]: true,
                [styles.root]: true,
            },
            className,
        ),
        classNames: {
            inner: styles.inner,
            label: styles.label,
        },
        variant: 'subtle' as const,
        ...props,
        children,
    };

    if (to) {
        return (
            <Button
                {...common}
                component={Link}
                draggable={false}
                onDragStart={handleLinkDragStart}
                to={to}
            />
        );
    }

    return <Button {...common} />;
};

export const MemoizedSidebarItem = memo(SidebarItem);
