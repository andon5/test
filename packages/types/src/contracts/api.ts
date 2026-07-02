export type ApiError = {
  code: string;
  message: string;
  field?: string;
};

export type ApiResult<TData> =
  | {
      data: TData;
      ok: true;
    }
  | {
      errors: ApiError[];
      ok: false;
    };

export type Money = {
  amount: number;
  currency: "UAH";
};

