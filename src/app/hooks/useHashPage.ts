"use client";

import { useEffect, useState } from "react";
import { PageData } from "@/app/types";
import { slug } from "@/app/util/slugUtil";
import { useParams } from "next/navigation";

const useHashPage = (pages: PageData[]) => {
  const params = useParams();
  const [hash, setHash] = useState("");
  useEffect(() => {
    const onHashChanged = () => {
      console.log("HASH CHANGE", window.location.hash);
      setHash(window.location.hash);
    };
    setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChanged);
    return () => {
      window.removeEventListener("hashchange", onHashChanged);
    };
  }, [params]);
  const formattedHash = hash.replace("#", "");
  return hash
    ? pages.find((page) => slug(page.title) === formattedHash)
    : undefined;
};

export function setHash(hash: string) {
  window.location.hash = `#${slug(hash)}`;
}

export default useHashPage;
