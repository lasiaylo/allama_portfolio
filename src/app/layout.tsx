import type { Metadata } from "next";
import "./globals.css";
import "./page.css";
import React from "react";
import { Flex, Theme } from "@radix-ui/themes";
import { FetchPersonalInfo, FetchTabNames } from "@/lib/contentful";

import { Fraunces } from "next/font/google";
import { Spotlight } from "@/app/components/spotlight";
import { ContactInfo } from "@/app/components/contactInfo";
import { Sidebar } from "@/app/components/sidebar";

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

  // @ts-ignore
  const tabNames: string[] = (await FetchTabNames()).map((tab) => tab.name);
  return (
    <html lang="en" className={fraunces.variable}>
      <body>
        <Theme accentColor={"indigo"}>
          <Flex className={"full"}>
            <Flex m="5" position="relative" flexGrow={"1"}>
              <Sidebar
                name={name}
                profilePicUrl={profilePic.url}
                description={description}
                tabNames={tabNames}
              />
              {children}
              <Spotlight />
              <ContactInfo email={contactEmail} />
            </Flex>
          </Flex>
        </Theme>
      </body>
    </html>
  );
}
