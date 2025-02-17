import {Page} from "./App.tsx";
import React from "react";
import {Box, Flex, Heading, Text} from "@radix-ui/themes";


export function ExpandedView({page}: { page: Page }) {
    const {
        title, desc, imagePath, yearStart, yearEnd, roles
    } = page;

    return (
        <Flex
            className={"debug"}
            direction={"column"}
            position={"absolute"}
            top={"0"}
            ml={"auto"}
            mr={"auto"}
            width={"50%"}
            height={"100%"}
            justify={"center"}
            align={"center"}
        >
            <Flex position={"relative"} justify={"center"} align={"center"}>
                <img
                    className={"image"}
                    src={imagePath}
                    alt={`${title} preview`}
                    width={"100%"}
                />
                <Box position={"absolute"}>
                    <Heading as={"h2"}>{page.title}</Heading>
                </Box>
            </Flex>
            <Flex pt="4" gap="5">
                <Flex direction={'column'} gap={"3"}>
                    <Text>
                        {yearStart == null ? yearEnd : `${yearStart} - ${yearEnd}`}
                    </Text>
                    <ul>
                        {roles.map((role, i) => (<li key={i}>{role}</li>))}
                    </ul>
                </Flex>
                <Text>{desc}</Text>
            </Flex>
        </Flex>
    )
}
