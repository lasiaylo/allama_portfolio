import React, {useEffect, useState} from "react";
import {Box, Container, Flex, Heading, Link, Text, Theme,} from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import "./App.css";
import classNames from "classnames";
import img from './assets/img.png';
import img1 from './assets/img_1.png';
import img2 from './assets/img_2.png';
import {TabSelector} from "./TabSelector.tsx";
import slugify from "slugify";
import {ExpandedView} from "./ExpandedView.tsx";

const EXAMPLE_1: Page = {
    imagePath: img,
    title: "My Neighbor Barry",
    desc: "A very elaborate description that can possibly go over many many many many lines. Look how long this goes, hoooo weeee.",
    yearEnd: 2020,
    roles: ["director", "editor", "producer"],
    href: "google.com"
};

const EXAMPLE_2: Page = {
    imagePath: img1,
    title: "My Morning Coffee",
    desc: "A short description",
    yearEnd: 2024,
    roles: ["director", "producer"],
    href: "google.com"
};

const EXAMPLE_3: Page = {
    imagePath: img2,
    title: "The Ballet Teacher",
    desc: "A description that can possibly go over many many lines.",
    yearEnd: 2021,
    roles: ["producer"],
    href: "google.com"
};

const EXAMPLE_4: Page = {
    imagePath: img2,
    title: "A very normal seeming man",
    desc: "A description that can possibly go over many many lines.",
    yearEnd: 2021,
    roles: ["producer"],
    href: "google.com"
};

const PAGES: Page[] = [
    EXAMPLE_1,
    EXAMPLE_2,
    EXAMPLE_3,
    EXAMPLE_4,
    EXAMPLE_1,
    EXAMPLE_2,
    EXAMPLE_3
];


export type Page = {
    imagePath: string,
    title: string,
    desc: string,
    roles: string[]
    href: string,
    yearEnd: number,
    yearStart?: number,
}

function App() {
    const tabs = ["directing", "editing", "acting", "the al show"];
    return (
        <Theme>
            <Flex width={"100vw"} height={"100vh"}>
            <Container position="relative" m="5" flexGrow={"1"} >
                <Flex direction={"column"} maxWidth={"200px"}>
                    <Heading as={"h1"}>allamaprabhu pattanashetty</Heading>
                    <img src={"assets/al.png"} alt={"Allaprabhu picture"} width={"125"}/>
                    {/*Convert to MarkDown*/}
                    <Text>New York based director, editor, and actor.</Text>
                    <Text>He also co-founded and runs 52Films, a film collective set on producing a new film every
                        week</Text>
                </Flex>
                <Flex direction={"column"} position={"absolute"} right={"0"} top={"20%"}>
                    <TabSelector tabs={
                        tabs.map(tab => ({
                                href: slugify(tab, {replacement: '-', lower: true}),
                                label: tab.toUpperCase()
                            })
                        )}
                    />
                    <TabSelector tabs={
                        PAGES.map(page => ({
                                href: `#${slugify(page.title, {replacement: '-', lower: true})}`,
                                label: page.title.toLowerCase()
                            })
                        )}
                    />
                </Flex>
                <ExpandedView page={PAGES[0]}/>
                <Box position={"absolute"} bottom="0" right={"0"}>allama123@gmail</Box>
            </Container>
            </Flex>
        </Theme>
    );
}



function FilmView({film, hasDescription, isFocus}: { film: Page, hasDescription: boolean, isFocus?: boolean }) {
    const {imagePath, title,} = film;
    return (
        <Flex direction="column" position={"relative"} width={isFocus ? "550px" : "170px"} flexShrink={"0"}
              align={"end"}>
            <img
                className={classNames("image", {"grayscale": !isFocus})}
                src={imagePath}
                alt={`${title} thumbnail`}
                width={"100%"}
            />
            {hasDescription &&
                <Flex direction={"column"} align={"end"} position={"absolute"} top="100%" right={"0"} pt={"1"}>
                    <Link href="https://www.google.com" color='indigo' underline={"always"}
                          target="_blank" rel="noopener noreferrer">{film.title}</Link>
                    <Text>{film.roles}</Text>
                    <Text>{"apr 2022"}</Text>
                </Flex>
            }
        </Flex>
    );
}

export default App;
