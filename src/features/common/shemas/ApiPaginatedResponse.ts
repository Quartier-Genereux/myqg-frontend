import z from "zod";

export const ResponsePaginationSchema = z.object({
  page: z.number(),
  pageSize: z.number(),
  pageCount: z.number(),
  total: z.number(),
});

export const ResponseMetaSchema = z.object({
  pagination: ResponsePaginationSchema,
});

export const ApiResponseSchema = <T extends z.ZodType>(schema: T) =>
  z.object({
    data: schema,
    meta: z.object(),
  });

export const ApiPaginatedResponseSchema = <T extends z.ZodType>(schema: T) =>
  z.object({
    data: z.array(schema),
    meta: ResponseMetaSchema,
  });

export type ApiPaginatedResponseI = z.infer<typeof ApiPaginatedResponseSchema>
