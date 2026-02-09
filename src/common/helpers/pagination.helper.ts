import { SelectQueryBuilder } from 'typeorm';

// pagination.helper.ts
export const DEFAULT_PAGE_SIZE = 5;

export function attachPagination(
  qb: SelectQueryBuilder<any>,
  page: number | string,
): SelectQueryBuilder<any> {
  const p = Number(page);
  const l = Number(DEFAULT_PAGE_SIZE);
  if (p > 0) qb.limit(l).offset((p - 1) * l);
  return qb;               // allow chaining
}

export function paginateFind(page:any) {
  const p = Number(page);
  return p > 0 ? { skip: (p - 1) * DEFAULT_PAGE_SIZE, take: DEFAULT_PAGE_SIZE } : {};
}