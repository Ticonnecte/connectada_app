import { useInfinitePagination } from "@/hooks/useInfinitePagination";
import { queryKeys } from "@/lib/react-query";
import { listPesquisasVigentesUseCase } from "@/service/pesquisa/listPesquisasVigentesUseCase";

interface Props {
  listPesquisasVigentesUseCase: ReturnType<typeof listPesquisasVigentesUseCase>;
}

export function usePesquisaViewModel({ listPesquisasVigentesUseCase }: Props) {
  const dataPesquisasState = useInfinitePagination({
    queryKey: [queryKeys.listPesquisasVigentes],
    queryFn: async ({ page, limit }) => {
      const response = await listPesquisasVigentesUseCase.exec({
        pageSize: limit,
        page: page,
      });

      return {
        data: response.data,
        nextPage: page + 1,
        totalPages: Math.ceil(response.totalRows / limit),
        totalItems: response.totalRows,
      }
    }
  });

  return { dataPesquisasState };
}
