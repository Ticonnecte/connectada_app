import { CheckStatusStyles as CS } from "./styles"

interface CheckStatusProps {
  title: string
  date: string
  desc: string
}

export function CheckStatusCard({ date, desc, title }: CheckStatusProps) {
  return (
    <CS.Container>
      <CS.Title>{title}</CS.Title>
      <CS.Date>{date}</CS.Date>
      <CS.DescContainer>
        <CS.Desc>{desc}</CS.Desc>
      </CS.DescContainer>
    </CS.Container>
  )
}
