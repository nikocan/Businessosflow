import React from 'react';

interface NoteItemProps {
    imageData: string;
}

const NoteItem: React.FC<NoteItemProps> = ({ imageData }) => {
    return (
        <div 
            className="w-48 h-48 bg-yellow-100 rounded-lg shadow-lg p-2 border-2 border-yellow-200 overflow-hidden transform rotate-[-2deg] transition-transform hover:rotate-0 hover:scale-105"
            style={{ userSelect: 'none' }}
        >
            <img 
                src={imageData} 
                alt="User note" 
                className="w-full h-full object-contain"
                draggable="false"
            />
        </div>
    );
};

export default NoteItem;
