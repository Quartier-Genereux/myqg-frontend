import { apiClient } from "../../../apiClient";
import { MediaApiResponse, type MediaI } from "../schemas/Media";

export async function uploadMedia(file: File): Promise<MediaI> {
  const formData = new FormData();
  formData.append("files", file);
  const response = await apiClient.postFormData(`/upload`, formData);
  const parseResult = MediaApiResponse.safeParse(response);
  if (!parseResult.success) {
    console.log(parseResult.error);
    throw parseResult.error;
  }
  if (parseResult.data.length === 0) {
    throw new Error("No media returned");
  }
  return parseResult.data[0];
}
