import { Page } from "./App.tsx";
import img from "./assets/img.png";
import img1 from "./assets/img_1.png";
import img2 from "./assets/img_2.png";

const EXAMPLE_1: Page = {
  imagePath: img,
  title: "My Neighbor Barry",
  desc: "A very elaborate description that can possibly go over many many many many lines. Look how long this goes, hoooo weeee.",
  yearEnd: 2020,
  roles: ["director", "editor", "producer"],
  href: "google.com",
};

const EXAMPLE_2: Page = {
  imagePath: img1,
  title: "My Morning Coffee",
  desc: "A short description",
  yearEnd: 2024,
  roles: ["director", "producer"],
  href: "google.com",
};

const EXAMPLE_3: Page = {
  imagePath: img2,
  title: "The Ballet Teacher",
  desc: "A description that can possibly go over many many lines.",
  yearEnd: 2021,
  roles: ["producer"],
  href: "google.com",
};

const EXAMPLE_4: Page = {
  imagePath: img2,
  title: "A very normal seeming man",
  desc: "A description that can possibly go over many many lines.",
  yearEnd: 2021,
  roles: ["producer"],
  href: "google.com",
};

const PAGES: Page[] = [
  EXAMPLE_1,
  EXAMPLE_2,
  EXAMPLE_3,
  EXAMPLE_4,
  EXAMPLE_1,
  EXAMPLE_2,
  EXAMPLE_3,
];

export async function FetchTabs() {
  return ["directing", "editing", "acting", "the al show"];
}

export async function FetchPages() {
  return PAGES;
}
