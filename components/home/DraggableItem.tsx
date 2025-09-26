import React, { useState, useRef, useEffect } from 'react';

interface DraggableItemProps {
    id: string;
    children: React.ReactNode;
    initialPosition: { x: number; y: number };
    onPositionChange: (id: string, position: { x: number; y: number }) => void;
}

const DraggableItemComponent: React.FC<DraggableItemProps> = ({ id, children, initialPosition, onPositionChange }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [position, setPosition] = useState(initialPosition);
    const dragOffset = useRef({ x: 0, y: 0 });
    const nodeRef = useRef<HTMLDivElement>(null);

    const handleDragStart = (clientX: number, clientY: number) => {
        if (nodeRef.current) {
            const rect = nodeRef.current.getBoundingClientRect();
            dragOffset.current = {
                x: clientX - rect.left,
                y: clientY - rect.top,
            };
            setIsDragging(true);
        }
    };

    const handleDragging = (clientX: number, clientY: number) => {
        if (!isDragging || !nodeRef.current) return;
        const parentRect = nodeRef.current.parentElement?.getBoundingClientRect();
        if (!parentRect) return;

        let newX = clientX - parentRect.left - dragOffset.current.x;
        let newY = clientY - parentRect.top - dragOffset.current.y;
        
        // Constrain within parent bounds
        newX = Math.max(0, Math.min(newX, parentRect.width - nodeRef.current.offsetWidth));
        newY = Math.max(0, Math.min(newY, parentRect.height - nodeRef.current.offsetHeight));

        setPosition({ x: newX, y: newY });
    };

    const handleDragEnd = () => {
        if (isDragging) {
            setIsDragging(false);
            onPositionChange(id, position);
        }
    };
    
    // Mouse Events
    const handleMouseDown = (e: React.MouseEvent) => handleDragStart(e.clientX, e.clientY);
    
    // Touch Events
    const handleTouchStart = (e: React.TouchEvent) => {
        e.stopPropagation(); // Prevent page scroll on touch
        handleDragStart(e.touches[0].clientX, e.touches[0].clientY);
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => handleDragging(e.clientX, e.clientY);
        const handleTouchMove = (e: TouchEvent) => handleDragging(e.touches[0].clientX, e.touches[0].clientY);

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleDragEnd);
            window.addEventListener('touchmove', handleTouchMove);
            window.addEventListener('touchend', handleDragEnd);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleDragEnd);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', handleDragEnd);
        };
    }, [isDragging, id, position, onPositionChange]); // Re-add listeners if state changes

    return (
        <div
            ref={nodeRef}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            style={{
                position: 'absolute',
                left: `${position.x}px`,
                top: `${position.y}px`,
                transform: isDragging ? 'scale(1.05)' : 'scale(1)',
                transition: isDragging ? 'none' : 'transform 0.1s ease-out',
                zIndex: isDragging ? 1000 : 1,
                cursor: isDragging ? 'grabbing' : 'grab',
            }}
        >
            {children}
        </div>
    );
};

export default DraggableItemComponent;
