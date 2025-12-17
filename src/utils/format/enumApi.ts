import { PIList } from "@/types/interfaces/base"

export function EnumApiToInputSelectData(data: PIList[]) {
  return data.map((item) => ({ label: item.text, value: item.value }))
}
