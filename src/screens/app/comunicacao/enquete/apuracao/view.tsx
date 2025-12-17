import FullScreen from "@/components/fullscreen";
import { useEnqueteApuracaoViewmodel } from "./viewmodel";
import { Container, QuestionApurationContent, QuestionApurationPercent, QuestionApurationWrapper, QuestionContainer, QuestionLabel, Title } from "./styles";

type Props = ReturnType<typeof useEnqueteApuracaoViewmodel>;

export function EnqueteApuracaoView(props: Props) {
    const {
        loading,
        resultado,
    } = props;

    return (
        <FullScreen isLoadingPage={loading}>
            <Container>
                <Title>{resultado?.nome}</Title>
                {resultado?.resultado.map((resultado) => (
                    <QuestionContainer key={resultado.opcaoIdx}>
                        <QuestionLabel>{resultado.texto}</QuestionLabel>
                        <QuestionApurationWrapper>
                            <QuestionApurationContent percentWidth={resultado.porcentagem} />
                            <QuestionApurationPercent>
                                {resultado.porcentagem}%
                            </QuestionApurationPercent>
                        </QuestionApurationWrapper>
                    </QuestionContainer>
                ))}
            </Container>
        </FullScreen>
    )
}