export type PageFeature = {
  title: string;
  text: string;
  meta: string;
  specs?: Array<{
    label: string;
    value: string;
  }>;
};

export type AccessDetail = {
  label: string;
  text: string;
};
