import { Box, Flex, Heading, Text } from "@radix-ui/themes";
import Image from "next/image";
import { Page } from "@/app/page";

export function PageView({ page }: { page: Page }) {
  if (page == null) return;
  const { title, desc, imagePath, yearStart, yearEnd, roles } = page;

  return (
    <Flex
      className={"debug"}
      direction={"column"}
      ml={"auto"}
      mr={"auto"}
      width={"50%"}
      justify={"center"}
      align={"center"}
      p={"4"}
    >
      <a href="google.com">
        <Flex position={"relative"} justify={"center"} align={"center"}>
          <Image
            className={"image"}
            src={imagePath}
            alt={`${title} preview`}
            height={"125"}
            width={"125"}
          />
          <Box position={"absolute"}>
            <Heading as={"h2"}>{page.title}</Heading>
          </Box>
        </Flex>
      </a>
      <Flex pt="4" gap="5" width={"100%"}>
        <Flex direction={"column"} gap={"3"}>
          <Text>
            {yearStart == null ? yearEnd : `${yearStart} - ${yearEnd}`}
          </Text>
          <ul>
            {roles.map((role, i) => (
              <li key={i}>{role}</li>
            ))}
          </ul>
        </Flex>
        <Box>
          <Text>{desc}</Text>
        </Box>
      </Flex>
    </Flex>
  );
}
