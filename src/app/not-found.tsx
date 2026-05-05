import Link from "next/link";
import { Flex, Heading, Text } from "@radix-ui/themes";

export default function NotFound() {
  return (
    <Flex>
      <Heading as={"h2"}>404</Heading>
      <Text as={"p"}>This page could not be found</Text>
      <Link href="/public">Return Home</Link>
    </Flex>
  );
}
