import z from "zod";

export const MediaSchema = z.object({
  id: z.number(),
  documentId: z.string().brand<"MediaId">(),
  url: z.string(),
  name: z.string(),
});

export const MediaApiResponse = z.array(MediaSchema);
export type MediaI = z.infer<typeof MediaSchema>;
/*const obj = [
  {
    id: 2,
    documentId: "az2w0r3d5ojx8msibets1ams",
    name: "Facture - FA261113003156.pdf",
    alternativeText: null,
    caption: null,
    focalPoint: null,
    width: null,
    height: null,
    formats: null,
    hash: "Facture_FA_261113003156_ab890dc4c7",
    ext: ".pdf",
    mime: "application/pdf",
    size: 236.48,
    url: "/uploads/Facture_FA_261113003156_ab890dc4c7.pdf",
    previewUrl: null,
    provider: "local",
    provider_metadata: null,
    createdAt: "2026-12-07T09:34:52.345Z",
    updatedAt: "2026-12-07T09:34:52.345Z",
    publishedAt: "2026-12-07T09:34:52.345Z",
    isUrlSigned: false,
  },
];*/
