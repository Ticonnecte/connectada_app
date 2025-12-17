import FullScreen from '@/components/fullscreen';
import { Container } from './styles';

import { CreateSellerProfileCard } from "./components/createSellerProfileCard"
import { useMyCommercesViewModel } from './viewmodel';
import { FlatList } from 'react-native';
import { CardMyCommerce } from './components/cardMyCommerce';

type Props = ReturnType<typeof useMyCommercesViewModel>
export function MyCommercesView(props: Props) {

  const {
    myCommerces,
    isFetching,
    isPendingDeleteMyCommerce,
    goToProfileCreate,
    goToCommerceDetails,
    deleteMyCommerce
  } = props;

  return (
    <FullScreen isLoadingPage={isFetching}>
      <Container>
        <CreateSellerProfileCard
          onPress={() => goToProfileCreate()}
        />

        <FlatList
          style={{ marginTop: 20 }}
          data={myCommerces}
          extraData={myCommerces}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <CardMyCommerce
              id={item.id}
              goToCommerceDetails={goToCommerceDetails}
              isPendingDelete={isPendingDeleteMyCommerce}
              openAt={item.abreAs}
              closeAt={item.fechaAs}
              title={item.nome}
              imageUrl={item.fotoCapa}
            />
          )}
          contentContainerStyle={{ gap: 12 }} // opcional: padding nas laterais
        />
      </Container>
    </FullScreen>
  )
}