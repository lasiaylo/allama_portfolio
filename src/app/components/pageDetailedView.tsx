import { Box, Flex, Text } from "@radix-ui/themes";
import Image from "next/image";
import { PageData } from "@/app/page";
import { PageTitle } from "@/app/components/PageTitle";
import React from "react";

export function PageDetailedView({
  page,
  hover,
}: {
  page?: PageData;
  hover?: string;
}) {
  if (page === undefined && hover === undefined) return;

  return (
    <Flex
      position={"absolute"}
      className={"debug-red"}
      direction={"column"}
      top={"27%"}
      width={"50%"}
      maxWidth={"600px"}
      justify={"center"}
      align={"center"}
    >
      {page && (
        <a href="google.com">
          <Flex justify={"center"} align={"center"}>
            <Image
              className={"image"}
              src={page?.previewImage.url}
              alt={`${page.title} preview`}
              height={"360"}
              width={"600"}
            />
            <PageTitle selected={page} />
          </Flex>
        </a>
      )}
      {page === undefined && hover && (
        <Flex
          height={"360px"}
          width={"600px"}
          justify={"center"}
          align={"center"}
        >
          <PageTitle hover={hover} />
        </Flex>
      )}
      {page && <PageDetails page={page} />}
    </Flex>
  );
}

function PageDetails({ page }: { page: PageData }) {
  const { description, yearStart, yearFinished, roles } = page;
  return (
    <Flex pt="4" gap="5" width={"100%"}>
      <Flex direction={"column"} gap={"3"}>
        <Text>
          {yearStart == null ? yearFinished : `${yearStart} - ${yearFinished}`}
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
  );
}
