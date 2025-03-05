import type { Metadata } from "next";
import "./globals.css";
import "./page.css";
import React from "react";
import { Box, Flex, Text, Theme } from "@radix-ui/themes";
import { FetchPersonalInfo } from "@/lib/contentful";

import { Fraunces } from "next/font/google";
import { Spotlight } from "@/app/components/spotlight";
import {
  ContactInfo,
  PersonalInfoCard,
} from "@/app/components/personalInfoCard";

// If loading a variable font, you don't need to specify the font weight
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: "Allamaprabhu Portfolio",
  description: "Portfolio site for Allamaprabhu",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { name, description, contactEmail, profilePic } =
    await FetchPersonalInfo();
  return (
    <html lang="en" className={fraunces.variable}>
      <body>
        <Theme accentColor={"indigo"}>
          <Flex className={"full"}>
            <Flex m="5" position="relative" flexGrow={"1"}>
              {children}
              <Spotlight />
              <PersonalInfoCard
                name={name}
                profilePicUrl={profilePic.url}
                description={description}
              />
              <ContactInfo email={contactEmail} />
            </Flex>
          </Flex>
        </Theme>
      </body>
    </html>
  );
}
