import type { Metadata } from "next";
import "./globals.css";
import "./page.css";
import React from "react";
import { Flex, Theme } from "@radix-ui/themes";
import { FetchPersonalInfo, FetchTabandPageNames } from "@/lib/contentful";

import { Fraunces } from "next/font/google";
import { Spotlight } from "@/app/components/spotlight";
import { Sidebar } from "@/app/components/sidebar";
import { TabMeta } from "@/app/types";
import { slug } from "@/app/util/slugUtil";
import Profile from "@/app/components/profilePic";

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

  const names = await FetchTabandPageNames();
  const tabDict: Map<string, TabMeta> = new Map<string, TabMeta>();
  // @ts-ignore
  names.forEach((tab) => {
    tabDict.set(slug(tab.name), {
      // @ts-ignore
      name: tab.name,
      pages: tab.pagesCollection.items,
    });
  });

  return (
    <html lang="en" className={fraunces.variable}>
      <body>
        <Theme accentColor={"indigo"}>
          <Flex className={"full transparent"}>
            <Flex m="5" position="relative" flexGrow={"1"}>
              <Sidebar
                name={name}
                profilePicUrl={profilePic.url}
                description={description}
                tabs={tabDict}
                contact={contactEmail}
              />
              <Profile url={profilePic.url} />
              {children}
              <Spotlight />
            </Flex>
          </Flex>
        </Theme>
      </body>
    </html>
  );
}
