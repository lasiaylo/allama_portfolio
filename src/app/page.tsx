import "@radix-ui/themes/styles.css";
import React from "react";
import { FetchPersonalInfo } from "@/lib/contentful";
import ProfileDescription from "@/app/components/profileDescription";

export default async function Page() {
  const { description1, description2 } = await FetchPersonalInfo();
  return (
    <ProfileDescription
      description1={description1}
      description2={description2}
    />
  );
}
