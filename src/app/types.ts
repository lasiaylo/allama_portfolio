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
  description: string;
  yearFinished: string;
  roles: string[];
  previewImage: Media;
  link: string;
  previewVideo?: Media;
  yearStart?: string;
};
