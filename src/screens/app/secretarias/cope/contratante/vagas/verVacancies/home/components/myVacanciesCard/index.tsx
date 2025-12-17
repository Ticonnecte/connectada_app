import { SeeVacanciesStyles as VS } from "./styles"

interface MyVacanciesCardProps {
  company: string
  job: string
  remuneration: string
  experience: string
  onPress: () => void
}

export function MyVacanciesCard({ company, experience, job, remuneration, onPress }: MyVacanciesCardProps) {
  return (
    <VS.CardBody onPress={onPress}>
      <VS.Title>{company}</VS.Title>
      <VS.InfoContainer>
        <VS.TextColumn>
          <VS.Desc>{job}</VS.Desc>
          <VS.Desc>Salário: {remuneration}</VS.Desc>
          <VS.Desc>Experiência: {experience}</VS.Desc>
        </VS.TextColumn>
      </VS.InfoContainer>
    </VS.CardBody>
  )
}
