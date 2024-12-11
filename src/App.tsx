import React, { useEffect, useState } from "react";
import { Box, Container, Flex, Text, Theme } from "@radix-ui/themes";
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
  EXAMPLE_3,
  EXAMPLE_1,
  EXAMPLE_2,
  EXAMPLE_3
];

function clamp(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}

function App() {
  const [focus, setFocus] = useState(0);
  const [loadIndex, setLoadIndex] = useState(0);
  const films = FILMS.map((film, idx) => ({
    ...film,
    idx: idx
  }));
  const idx = Math.floor(focus);
  const before = films.slice(idx + 1);
  const after = films.slice(0, idx).reverse();

  useEffect(() => {
    const onScroll = (e: any) => {
      setFocus(focus => clamp(Math.abs((e.deltaY * 0.005 + focus) % films.length), 0, films.length - 1));
    };

    const fn = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setFocus(focus => Math.floor(Math.min(focus + 1, films.length - 1)));
      else if (e.key === "ArrowLeft") setFocus(focus => Math.floor(Math.max(focus - 1, 0)));
    };
    window.addEventListener("keydown", fn);
    window.addEventListener("wheel", onScroll);
    return () => {
      window.removeEventListener("keydown", fn);
      window.removeEventListener("wheel", onScroll);
    };
  }, []);

  const focusFilm = films[idx];
  return (
    <Theme>
      <Container height={"calc(100vh - 24px)"} maxWidth={"calc(100vw - 24px)"} p={"3"}>
        <Flex height={"100%"} direction={"column"} justify={"between"}>
          <Flex justify={"between"} width={"550px"}>
            <Text>allamaprabhu's movies</Text>
            <Selector />
          </Flex>
          <Flex direction={"column"} gap={"3"} height="550px" overflowY={"clip"}>
            <Flex gap={"3"} align={"end"} overflowX={"clip"}>
              <Box position={"relative"}>
                <FilmView film={films[idx]} hasDescription={true} isFocus={true} />
                <Flex direction={"column"} align={"end"} position={"absolute"} right={"0"}>
                  <Text>{focusFilm.title}</Text>
                  <Text>{focusFilm.roles}</Text>
                  <Text>{"apr 2022"}</Text>
                </Flex>
              </Box>
              {after.map(film => <FilmView film={film} hasDescription={true} />)}
            </Flex>
            {before.map(film => <FilmView film={film} />)}
          </Flex>
        </Flex>

      </Container>
    </Theme>
  );
}

function Selector() {
  return (
    <>
      [x]directing [ ] editing [] acting [] the al show
    </>
  );
}

type Film = {
  imagePath: string,
  title: string,
  roles: string
}

function FilmView({ film, hasDescription, isFocus }: { film: Film, hasDescription: boolean, isFocus?: boolean }) {
  const { imagePath, title, roles } = film;
  return (
    <Flex direction="column" position={"relative"} width={isFocus ? "550px" : "170px"} flexShrink={"0"} align={"end"}>
      <img
        className={classNames("image", { "grayscale": !isFocus })}
        src={imagePath}
        alt={`${title} thumbnail`}
        width={"100%"}
      />
      {hasDescription &&
        <Flex direction={"column"} align={"end"} position={"absolute"} top="100%" right={"0"}>
          <Text>{film.title}</Text>
          {isFocus &&
            <>
              <Text>{film.roles}</Text>
              <Text>{"apr 2022"}</Text>
            </>
          }
        </Flex>
      }
    </Flex>
  );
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
