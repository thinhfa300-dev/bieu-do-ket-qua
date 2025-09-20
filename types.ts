
export enum ResultType {
  Tai = 'Tài',
  Xiu = 'Xỉu',
}

export type CellData = {
  type: ResultType;
  id: number;
} | null;

export type ColumnData = CellData[];

export type GridData = ColumnData[];
