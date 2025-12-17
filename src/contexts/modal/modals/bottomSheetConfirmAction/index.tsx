import { ActivityIndicator } from "react-native";
import { bottomSheetPropsType, useBottomSheetContext } from "../../BottomSheetContext"
import { Sheet } from "../../components/bottomSheet"
import {
    Container,
    Content,
    Title,
    Button,
    ButtonText,
} from "./styles"

interface bottomSheetConfirmActionProps extends bottomSheetPropsType {
    title: string;
    loading: boolean;
    action: () => Promise<void>;
}

export function bottomSheetConfirmAction({ title, onClose, loading, action }: bottomSheetConfirmActionProps) {
    const { closeModal } = useBottomSheetContext()


    return (
        <Sheet onClose={onClose} height={150}>
            <Container>
                <Title>{title}</Title>
                <Content>
                    <Button type="secondary" activeOpacity={0.6} onPress={onClose}>
                        <ButtonText type="secondary">cancelar</ButtonText>
                    </Button>

                    <Button type="primary" activeOpacity={0.6} onPress={action}>
                        {!loading
                            ? <ButtonText type="primary">confirmar</ButtonText>
                            : <ActivityIndicator size="small" color="#fff" />
                        }
                    </Button>
                </Content>
            </Container>
        </Sheet>
    )
}
