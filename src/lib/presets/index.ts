import { defaultPreset } from "./default";
import { hydraulikLesznoPreset } from "./hydraulik-leszno";
import type { SitePreset } from "./types";

export type PresetId = "default" | "hydraulik-leszno";

export const PRESETS: Record<PresetId, SitePreset> = {
  default: defaultPreset,
  "hydraulik-leszno": hydraulikLesznoPreset,
};

export const PRESET_IDS = Object.keys(PRESETS) as PresetId[];

const DEFAULT_PRESET_ID: PresetId = "hydraulik-leszno";

export function getActivePreset(): SitePreset {
  const raw = import.meta.env.VITE_CITY_PRESET as string | undefined;
  if (raw && raw in PRESETS) {
    return PRESETS[raw as PresetId];
  }
  return PRESETS[DEFAULT_PRESET_ID];
}

export type {
  FaqItem,
  FormOptionGroup,
  GalleryItem,
  ReviewItem,
  ServiceIcon,
  ServiceItem,
  SitePreset,
} from "./types";
