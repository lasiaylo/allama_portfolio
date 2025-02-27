import { Box, Flex, Text } from "@radix-ui/themes";
import Image from "next/image";
import { PageTitle } from "@/app/components/PageTitle";
import React from "react";
import classNames from "classnames";
import { PageData } from "@/app/types";

export function PageDetailedView({
  page,
  hover,
}: {
  page?: PageData;
  hover?: string;
}) {
  if (page === undefined && hover === undefined) return;

  const onlyHover = page === undefined && hover;

  return (
    <Flex
      className={classNames({
        card: !onlyHover,
        "no-select": onlyHover,
      })}
      position={"absolute"}
      direction={"column"}
      top={"27%"}
      width={"50%"}
      maxWidth={"600px"}
      justify={"center"}
      align={"center"}
    >
      {page && (
        <a href={page.link}>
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
      {onlyHover && (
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
  const formattedFinished = new Date(yearFinished).getFullYear();
  const formattedStart = yearStart ? new Date(yearStart).getFullYear() : null;
  return (
    <Flex className="card page-details" p="2" pt="4" gap="6" width={"100%"}>
      <Flex direction={"column"} gap={"3"}>
        <Text>
          {formattedStart == null
            ? formattedFinished
            : `${formattedStart} – ${formattedFinished}`}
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
