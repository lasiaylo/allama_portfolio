import React, { useEffect, useState } from "react";
import { Flex, Text, Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import "./App.css";
import classNames from "classnames";

const EXAMPLE_1: Film = {
  imagePath: "src/assets/img.png",
  title: "My Neighbor Barry",
  roles: "director, editor, producer"
};

const EXAMPLE_2: Film = {
  imagePath: "src/assets/img_1.png",
  title: "My Morning Coffee",
  roles: "director, producer"
};

const EXAMPLE_3: Film = {
  imagePath: "src/assets/img_2.png",
  title: "The Ballet Teacher",
  roles: "producer"
};

const FILMS: Film[] = [
  EXAMPLE_1,
  EXAMPLE_2,
  EXAMPLE_3
];

let DECAY_RATE = 1000;


function clamp(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}

function App() {
  const [focus, setFocus] = useState(0);
  const films = FILMS.map((film, idx) => ({
    ...film,
    idx: idx
  }));
  const idx = Math.floor(focus);
  const before = films.slice(idx + 1);
  const after = films.slice(0, idx);

  useEffect(() => {
    const onScroll = (e: any) => {
      setFocus(focus => clamp(Math.abs((e.deltaY * 0.002 + focus) % films.length), 0, films.length - 1));
    };

    const fn = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setFocus(focus => Math.min(focus + 1, films.length - 1));
      else if (e.key === "ArrowLeft") setFocus(focus => Math.max(focus - 1, 0));
    };
    window.addEventListener("keydown", fn);
    // return () => window.removeEventListener("scroll", onScroll);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  return (
    <Theme>
      <Flex direction={"column"}>
        <Flex direction={"column"} mb={"100px"}>
          <Text mb={"auto"}>allamaprabhu pattenashetty</Text>
          <Selector />
        </Flex>
        <Text>{idx}</Text>
        <Flex direction={"column"} gap={"3"}>
        <Flex gap={"3"} align={"end"}>
          <FilmView film={films[idx]} isFocus={true} />
          {after.map(film => <FilmView film={film} />)}
        </Flex>
        {before.map(film => <FilmView film={film} />)}
        </Flex>
      </Flex>

    </Theme>
  );
}

function Selector() {
  return (
    <>
      [x] directing [ ] editing [] acting [] the al show
    </>
  );
}

type Film = {
  imagePath: string,
  title: string,
  roles: string
}

function FilmView({ film, isFocus }: { film: Film, isFocus?: boolean }) {
  const { imagePath, title, roles } = film;
  return (
    <Flex width={isFocus ? "400px": "200px"} direction={"column"} align={"end"}>
      <img
        className={classNames("image", { "grayscale": !isFocus })}
        src={imagePath}
        alt={`${title} thumbnail`}
        width={"100%"}
      />
      {false && <>
        <Text>{film.title}</Text>
        <Text>{film.roles}</Text>
        <Text>{"apr 2022"}</Text>
      </>
      }
    </Flex>
  )
    ;
}

function getRandomColor() {
  var letters = "0123456789ABCDEF";
  var color = "#";
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}


export default App;
