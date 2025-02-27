import "@radix-ui/themes/styles.css";
import "./page.css";

export type Media = {
  url: string;
  width: number;
  height: number;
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

export default function Page() {
  return <div>root page</div>;
}
