import { SeeVacanciesStyles as VS } from "./styles"

interface VacanciesCardProps {
  company: string
  job: string
  remuneration: number
  experience: string
  onPress: () => void
}

export function VacanciesCard({ company, experience, job, remuneration, onPress }: VacanciesCardProps) {
  return (
    <VS.CardBody>
      <VS.Title>{company}</VS.Title>
      <VS.InfoContainer>
        <VS.TextColumn>
          <VS.Desc>{job}</VS.Desc>
          <VS.Desc>Salário: R${remuneration}</VS.Desc>
          <VS.Desc>
            Experiência: {experience === "0" ? "Não há necessidade de experiência prévia" : `${experience} ano(s)`}
          </VS.Desc>
        </VS.TextColumn>
        <VS.ButtonContainer>
          <VS.Button onPress={onPress}>
            <VS.ButtonText>Candidatar</VS.ButtonText>
          </VS.Button>
        </VS.ButtonContainer>
      </VS.InfoContainer>
    </VS.CardBody>
  )
}
