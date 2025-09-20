import React from 'react';
import { GridData } from '../types';
import { GRID_ROWS, GRID_COLS } from '../constants';
import ResultCell from './ResultCell';

interface GridDisplayProps {
  data: GridData;
}

const GridDisplay: React.FC<GridDisplayProps> = ({ data }) => {
  const cells = [];
  // We iterate row-by-row to build a 1D array of cells.
  // CSS Grid will then place them correctly into a 2D grid structure.
  for (let rowIndex = 0; rowIndex < GRID_ROWS; rowIndex++) {
    for (let colIndex = 0; colIndex < GRID_COLS; colIndex++) {
      // Find the corresponding column data for the current display column
      // `data` contains only visible columns, so we can index it directly.
      const column = data[colIndex];
      const cellData = column ? column[rowIndex] : null;
      cells.push(
        <ResultCell key={`cell-${colIndex}-${rowIndex}`} data={cellData || null} />
      );
    }
  }

  return (
    <div 
      className="grid rounded-lg overflow-hidden"
      style={{ gridTemplateColumns: `repeat(${GRID_COLS}, minmax(2.5rem, 1fr))` }}
      role="grid"
      aria-rowcount={GRID_ROWS}
      aria-colcount={GRID_COLS}
    >
      {cells}
    </div>
  );
};

export default GridDisplay;
