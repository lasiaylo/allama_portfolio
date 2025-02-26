import { Box, Flex, Heading, Text } from "@radix-ui/themes";
import Image from "next/image";
import { PageData } from "@/app/page";
import { PageTitle } from "@/app/components/PageTitle";
import React from "react";

export function PageExpandedView({
  page,
  hover,
}: {
  page: PageData;
  hover?: string;
}) {
  if (page == null) return;
  const { title, description, previewImage, yearStart, yearFinished, roles } =
    page;

  return (
    <Flex
      position={"absolute"}
      className={"debug-red"}
      direction={"column"}
      top={"27%"}
      width={"50%"}
      justify={"center"}
      align={"center"}
    >
      <a href="google.com">
        <Flex justify={"center"} align={"center"}>
          <Image
            className={"image"}
            src={previewImage.url}
            alt={`${title} preview`}
            height={"360"}
            width={"600"}
          />
          <PageTitle selected={page} hover={hover} />
        </Flex>
      </a>
      <Flex pt="4" gap="5" width={"100%"}>
        <Flex direction={"column"} gap={"3"}>
          <Text>
            {yearStart == null
              ? yearFinished
              : `${yearStart} - ${yearFinished}`}
          </Text>
          <ul>
            {roles.map((role, i) => (
              <li key={i}>{role}</li>
            ))}
          </ul>
        </Flex>
        <Box>
          <Text>{description}</Text>
        </Box>
      </Flex>
    </Flex>
  );
}
