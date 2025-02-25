import "@radix-ui/themes/styles.css";
import "./page.css";

export type Media = {
  url: string;
  width: number;
  height: number;
};
export type PageData = {
  id: string;
  title: string;
  description: string;
  yearFinished: string;
  previewImage: Media;
  link: string;
  previewVideo?: Media;
};

export default function Page() {
  return <div>root page</div>;
}
