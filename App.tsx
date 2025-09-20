import React, { useState, useEffect, useCallback, useMemo } from 'react';
import GridDisplay from './components/GridDisplay';
import { ResultType, GridData, ColumnData, CellData } from './types';
import { fetchSheetData } from './services/mockDataService';
import { GRID_ROWS, GRID_COLS } from './constants';

const App: React.FC = () => {
  const [results, setResults] = useState<ResultType[]>([]);
  const [gridData, setGridData] = useState<GridData>([]);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const processDataToGrid = useCallback((data: ResultType[]): GridData => {
    if (!data || data.length === 0) {
        return [];
    }

    const allColumns: ColumnData[] = [];
    if (data.length > 0) {
        let currentColumn: CellData[] = [];
        let uniqueId = 0;

        data.forEach((result, index) => {
            const prevResult = index > 0 ? data[index - 1] : null;
            
            if (result !== prevResult && currentColumn.length > 0) {
               allColumns.push(currentColumn);
               currentColumn = [];
            } else if (currentColumn.length >= GRID_ROWS) {
                allColumns.push(currentColumn);
                currentColumn = [];
            }

            currentColumn.push({ type: result, id: uniqueId++ });
        });

        if (currentColumn.length > 0) {
            allColumns.push(currentColumn);
        }
    }

    return allColumns.slice(-GRID_COLS);
  }, []);

  useEffect(() => {
    setGridData(processDataToGrid(results));
  }, [results, processDataToGrid]);
  
  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      if (!isMounted) return;
      setError(null);
      try {
        const fetchedResults = await fetchSheetData();
        if (isMounted) {
          setResults(fetchedResults);
        }
      } catch (err) {
        if (isMounted) {
          setError('Không thể tải dữ liệu. Vui lòng thử lại.');
        }
        console.error(err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    if (isPaused) return;

    setIsLoading(true);
    fetchData(); // Initial fetch
    
    const intervalId = setInterval(fetchData, 5000); // Poll every 5 seconds

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, [isPaused]);

  const stats = useMemo(() => {
    const flatResults = gridData.flat().filter(Boolean);
    const taiCount = flatResults.filter(r => r!.type === ResultType.Tai).length;
    const xiuCount = flatResults.filter(r => r!.type === ResultType.Xiu).length;
    return { tai: taiCount, xiu: xiuCount, total: flatResults.length };
  }, [gridData]);

  return (
    <main className="bg-gradient-to-br from-slate-900 to-indigo-900 min-h-screen flex flex-col items-center justify-center p-4 font-sans text-white antialiased">
      <div className="w-full max-w-7xl mx-auto flex flex-col">
        <header className="mb-6 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-300 to-indigo-400 text-transparent bg-clip-text">
            Biểu Đồ Kết Quả
          </h1>
          <p className="text-slate-400 mt-2">Dữ liệu cập nhật trực tiếp từ Google Sheet.</p>
        </header>
        
        <div className="rounded-xl shadow-2xl shadow-black/50 overflow-hidden bg-slate-800/50 backdrop-blur-sm border border-slate-700">
           <div className="overflow-x-auto p-2">
             {isLoading && gridData.length === 0 ? (
               <div className="min-h-[288px] flex flex-col items-center justify-center text-center p-4">
                 <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-4"></div>
                 <p className="text-lg font-semibold text-slate-300">Đang tải dữ liệu...</p>
                 <p className="text-sm text-slate-400">Vui lòng chờ trong giây lát.</p>
               </div>
             ) : error ? (
               <div className="min-h-[288px] flex items-center justify-center text-center p-4">
                 <p className="text-red-400">{error}</p>
               </div>
             ) : (
               <GridDisplay data={gridData} />
             )}
           </div>
        </div>

        <footer className="mt-6">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2.5" aria-label={`Tài: ${stats.tai}`}>
                        <div className="w-5 h-5 rounded-full bg-slate-800 border-2 border-slate-400 flex-shrink-0"></div>
                        <span className="font-medium text-slate-300">Tài (<span className="font-semibold text-white">{stats.tai}</span>)</span>
                    </div>
                    <div className="flex items-center space-x-2.5" aria-label={`Xỉu: ${stats.xiu}`}>
                        <div className="w-5 h-5 rounded-full bg-white flex-shrink-0"></div>
                        <span className="font-medium text-slate-300">Xỉu (<span className="font-semibold text-white">{stats.xiu}</span>)</span>
                    </div>
                </div>
                <button
                    onClick={() => setIsPaused(!isPaused)}
                    className="px-5 py-2.5 w-full sm:w-auto font-semibold text-white rounded-lg transition-all duration-300 shadow-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500"
                    aria-live="polite"
                >
                    {isPaused ? 'Tiếp Tục Cập Nhật' : 'Tạm Dừng Cập Nhật'}
                </button>
            </div>
        </footer>
      </div>
    </main>
  );
};

export default App;
