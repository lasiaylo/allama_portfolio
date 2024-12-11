import React, { useEffect, useState } from "react";
import { Box, Container, Flex, Grid, Text, Theme } from "@radix-ui/themes";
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

let DECAY_RATE = 1000;

function App() {
  const [focus, setFocus] = useState(1);
  const films = FILMS.map((film, idx) => ({
    ...film,
    idx: idx
  }));

  const getFilm = (offset: number) => {
    let i = focus + offset;
    const res = i >= films.length ? i - films.length : i;
    return films[Math.floor(res)];
  };

  useEffect(() => {
    const onScroll = (e) => {
      setFocus(focus => Math.abs((e.deltaY * 0.002 + focus) % films.length));
    };
    window.addEventListener("wheel", onScroll);
    setInterval(() => {

    }, DECAY_RATE);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  return (
    <Theme>
      <Container size={"3"} p={"3"}>
        <Flex direction={"column"} mb={"100px"}>
          <Text mb={"auto"}>allamaprabhu pattenashetty</Text>
          <Selector />
        </Flex>
        <Grid width="100%" columns={"5"} gap={"2"} align={"end"}>
          <Flex gridColumn={"1/4"} direction={"column"}>
            <FilmView film={getFilm(0)} isFocus={true} />
          </Flex>
          {Array(3).fill(0).map((_, idx) => {
            if (idx === 0) return;
            const film = getFilm(idx);
            return (
              <Box onClick={() => setFocus(film.idx)} key={idx}>
                <FilmView film={film} />
              </Box>
            );
          })}
          {films.length - 3 > 0 && Array(films.length - 3).fill(0).map((_, i) => {
            const idx = i + 3;
            const film = getFilm(idx);
            return (
              <Box gridColumn={"1"}onClick={() => setFocus(film.idx)} key={idx}>
                <FilmView film={film} />
              </Box>
            );
          })}

        </Grid>
      </Container>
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

function FilmView({ film, isFocus }: { film: Film, isFocus: boolean }) {
  const { imagePath, title, roles } = film;
  return (
    <Flex direction={"column"} align={"end"}>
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
