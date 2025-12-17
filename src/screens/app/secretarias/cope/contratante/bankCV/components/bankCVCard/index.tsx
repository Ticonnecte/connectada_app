import { BankCVStyles as BC } from "./styles"

interface BankCVCardProps {
  person: string
  job: string
  experience: string
  onPress: () => void
}

export function BankCVCard({ person, experience, job, onPress }: BankCVCardProps) {
  return (
    <BC.CardBody onPress={onPress}>
      <BC.Title>{person}</BC.Title>
      <BC.InfoContainer>
        <BC.TextColumn>
          <BC.Desc>{job}</BC.Desc>
          <BC.Desc>Experiência: {experience}</BC.Desc>
        </BC.TextColumn>
      </BC.InfoContainer>
    </BC.CardBody>
  )
}
