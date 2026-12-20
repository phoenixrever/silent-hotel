import type { ReferencePhotoKind } from "@/components/reference-photo";

export type PageFeature = {
  id?: string;
  title: string;
  text: string;
  meta: string;
  imageKind?: ReferencePhotoKind;
  imageKinds?: ReferencePhotoKind[];
  details?: string;
  priceLabel?: string;
  price?: string;
  specs?: Array<{
    label: string;
    value: string;
  }>;
  imageUrl?: string;
  imageAlt?: string;
  gallery?: Array<{
    imageUrl?: string;
    imageAlt?: string;
  }>;
};

export type AccessDetail = {
  label: string;
  text: string;
};
