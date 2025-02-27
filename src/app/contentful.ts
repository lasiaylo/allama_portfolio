import { PageData } from "@/app/types";

const EXAMPLE_1: PageData = {
  imagePath: "/img.png",
  title: "My Neighbor Barry",
  desc: "A very elaborate description that can possibly go over many many many many lines. Look how long this goes, hoooo weeee.",
  yearEnd: 2020,
  roles: ["director", "editor", "producer"],
  href: "google.com",
};

const EXAMPLE_2: PageData = {
  imagePath: "/img_1.png",
  title: "My Morning Coffee",
  desc: "A short description",
  yearEnd: 2024,
  roles: ["director", "producer"],
  href: "google.com",
};

const EXAMPLE_3: PageData = {
  imagePath: "/img_2.png",
  title: "The Ballet Teacher",
  desc: "A description that can possibly go over many many lines.",
  yearEnd: 2021,
  roles: ["producer"],
  href: "google.com",
};

const EXAMPLE_4: PageData = {
  imagePath: "../assets/img_2.png",
  title: "A very normal seeming man",
  desc: "A description that can possibly go over many many lines.",
  yearEnd: 2021,
  roles: ["producer"],
  href: "google.com",
};

const PAGES: PageData[] = [
  EXAMPLE_1,
  EXAMPLE_2,
  EXAMPLE_3,
  EXAMPLE_4,
  EXAMPLE_1,
  EXAMPLE_2,
  EXAMPLE_3,
];

export function FetchTabs() {
  return ["directing", "editing", "acting", "the al show"];
}

export function FetchFakePages() {
  return PAGES;
}
