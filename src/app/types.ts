export type Media = {
  url: string;
  width: number;
  height: number;
};

export type TabMeta = {
  name: string;
  pages: {
    sys: { id: string };
    title: string;
  }[];
};

export type PageData = {
  sys: { id: string };
  title: string;
  description1: string;
  description2: string;
  year: string;
  previewImage: Media;
  images: { items: Media[] };
  link: string;
  isSingle?: boolean;
};
