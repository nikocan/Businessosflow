import React, { useRef, useEffect, useState } from 'react';

interface DrawingCanvasProps {
    onSave: (imageData: string) => void;
    onClose: () => void;
}

const COLORS = ['#000000', '#EF4444', '#3B82F6', '#22C55E', '#F59E0B'];
const BRUSH_SIZES = [3, 6, 12];

const DrawingCanvas: React.FC<DrawingCanvasProps> = ({ onSave, onClose }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const contextRef = useRef<CanvasRenderingContext2D | null>(null);

    const [color, setColor] = useState(COLORS[0]);
    const [lineWidth, setLineWidth] = useState(BRUSH_SIZES[0]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            const rect = canvas.getBoundingClientRect();
            const scale = window.devicePixelRatio;
            canvas.width = rect.width * scale;
            canvas.height = rect.height * scale;
            
            const context = canvas.getContext('2d');
            if (context) {
                context.scale(scale, scale);
                context.lineCap = 'round';
                context.lineJoin = 'round';
                contextRef.current = context;
            }
        }
    }, []);

    useEffect(() => {
        if (contextRef.current) {
            contextRef.current.strokeStyle = color;
            contextRef.current.lineWidth = lineWidth;
        }
    }, [color, lineWidth]);

    const getCoordinates = (event: { clientX: number, clientY: number }) => {
        if (canvasRef.current) {
            const rect = canvasRef.current.getBoundingClientRect();
            return {
                offsetX: event.clientX - rect.left,
                offsetY: event.clientY - rect.top
            };
        }
        return { offsetX: 0, offsetY: 0 };
    };
    
    const startDrawing = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        const coordsEvent = 'touches' in event.nativeEvent ? event.nativeEvent.touches[0] : event.nativeEvent;
        const { offsetX, offsetY } = getCoordinates(coordsEvent);
        contextRef.current?.beginPath();
        contextRef.current?.moveTo(offsetX, offsetY);
        setIsDrawing(true);
    };

    const finishDrawing = () => {
        contextRef.current?.closePath();
        setIsDrawing(false);
    };

    const draw = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;
        const coordsEvent = 'touches' in event.nativeEvent ? event.nativeEvent.touches[0] : event.nativeEvent;
        const { offsetX, offsetY } = getCoordinates(coordsEvent);
        contextRef.current?.lineTo(offsetX, offsetY);
        contextRef.current?.stroke();
    };

    const handleSave = () => {
        if (canvasRef.current) {
            const imageData = canvasRef.current.toDataURL('image/png');
            onSave(imageData);
        }
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        const context = contextRef.current;
        if (canvas && context) {
            context.clearRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl h-[70vh] flex flex-col p-4 animate-modal-pop-in">
                <div className="flex-grow relative border-2 border-dashed border-slate-300 rounded-xl">
                    <canvas
                        ref={canvasRef}
                        onMouseDown={startDrawing}
                        onMouseUp={finishDrawing}
                        onMouseLeave={finishDrawing}
                        onMouseMove={draw}
                        onTouchStart={startDrawing}
                        onTouchEnd={finishDrawing}
                        onTouchMove={draw}
                        className="w-full h-full cursor-crosshair"
                    />
                </div>
                 <div className="flex-shrink-0 flex justify-between items-center pt-4">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                           {COLORS.map(c => (
                               <button key={c} onClick={() => setColor(c)} style={{ backgroundColor: c }} className={`w-8 h-8 rounded-full transition-transform duration-150 ${color === c ? 'ring-2 ring-offset-2 ring-sky-500 scale-110' : 'hover:scale-110'}`}></button>
                           ))}
                        </div>
                        <div className="h-8 w-px bg-slate-300"></div>
                        <div className="flex items-center gap-2">
                            {BRUSH_SIZES.map(s => (
                                <button key={s} onClick={() => setLineWidth(s)} className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors ${lineWidth === s ? 'bg-sky-500' : 'bg-slate-200 hover:bg-slate-300'}`}>
                                    <span className="bg-black rounded-full" style={{ width: s+2, height: s+2 }}></span>
                                </button>
                            ))}
                        </div>
                        <button onClick={clearCanvas} className="bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors text-sm">Temizle</button>
                    </div>

                    <div className="flex gap-3">
                        <button onClick={onClose} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-50">İptal</button>
                        <button onClick={handleSave} className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition-colors">Kaydet</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DrawingCanvas;
