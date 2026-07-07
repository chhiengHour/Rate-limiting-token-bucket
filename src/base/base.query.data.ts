export class BaseQueryData<T> {
    totalItems: number = 0;
    rows: T[];

    constructor(totalItems: number, rows: T[]) {
        this.totalItems = totalItems;
        this.rows = rows;
    }
}