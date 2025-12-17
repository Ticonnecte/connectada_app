import { apiErros } from "@/utils/errorApi";

type ResponseSuccess<data> = data & {
   sucesso: true;
};

type ResponseError<data> = data & {
   sucesso: false;
   error: number;
   error_description: string;
};

export type ResponseApi<dataSuccess, dataError> =
   | ResponseSuccess<dataSuccess>
   | ResponseError<dataError>;
