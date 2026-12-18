import { getPublicCatalogue } from "@/features/catalogue/api/catalogue.api";
import { getPublicSettings, mapPublicSettings } from "@/features/settings/api/public-settings";

export async function getPublicHomeData() {
  const [settings, catalogue] = await Promise.allSettled([
    getPublicSettings(),
    getPublicCatalogue(),
  ]);

  return {
    ...(settings.status === "fulfilled" ? settings.value : mapPublicSettings()),
    faculties: catalogue.status === "fulfilled" ? catalogue.value : [],
  };
}
