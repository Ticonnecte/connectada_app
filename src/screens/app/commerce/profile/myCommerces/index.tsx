import { getMyCommercesUseCase } from '@/service/comercio/getMyCommercesUseCase';
import { MyCommercesView } from './view';
import { useMyCommercesViewModel } from './viewmodel';
import { AxiosAdapter } from '@/infra/http/axiosAdapter';
import { deleteMyCommercesUseCase } from '@/service/comercio/deleteMyCommerceUseCase';

export function MyCommerces() {
  const methods = useMyCommercesViewModel({
    getMyCommercesUseCase: getMyCommercesUseCase(AxiosAdapter()),
    deleteMyCommerceUseCase: deleteMyCommercesUseCase(AxiosAdapter())
  })

  return <MyCommercesView {...methods} />
}