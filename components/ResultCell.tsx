import React from 'react';
import { CellData, ResultType } from '../types';

interface ResultCellProps {
  data: CellData;
}

const ResultCell: React.FC<ResultCellProps> = ({ data }) => {
  const renderCircle = () => {
    if (!data) return null;

    const baseClasses = 'w-6 h-6 rounded-full flex items-center justify-center transition-transform transform group-hover:scale-110 relative';
    
    // Tai (Over) - Dark circle with a subtle white glow
    if (data.type === ResultType.Tai) {
      return (
        <div className={baseClasses} title="Tài">
          <div className="absolute inset-0 rounded-full bg-slate-100/30 blur-md transition-opacity opacity-50 group-hover:opacity-100"></div>
          <div className="relative w-full h-full rounded-full bg-slate-800 border-2 border-slate-400"></div>
        </div>
      );
    } else {
      // Xiu (Under) - White circle with a cyan glow
      return (
        <div className={baseClasses} title="Xỉu">
           <div className="absolute inset-0 rounded-full bg-cyan-400/50 blur-md transition-opacity opacity-75 group-hover:opacity-100"></div>
           <div className="relative w-full h-full rounded-full bg-white"></div>
        </div>
      );
    }
  };

  return (
    <div className="group w-full aspect-square flex items-center justify-center border-r border-b border-slate-700 bg-black/10" role="gridcell">
      {renderCircle()}
    </div>
  );
};

export default ResultCell;
