export type PIList = {
  value: number | string
  text: string
  group: string
}

export interface PIPagination<T> {
  data: T[]
  page: number
  totalRows: number
  pageSize: number
  tipoPaginacao: number
}
