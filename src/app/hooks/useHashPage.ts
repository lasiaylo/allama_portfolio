"use client";

import { useEffect, useState } from "react";
import { PageData } from "@/app/types";
import { slug } from "@/app/util/slugUtil";
import { useParams } from "next/navigation";

export const useHash = (dep?: unknown) => {
  const [hash, setHash] = useState("");
  useEffect(() => {
    setHash(window.location.hash);

    const onHashChanged = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChanged);
    return () => {
      window.removeEventListener("hashchange", onHashChanged);
    };
  }, [dep]);
  return hash;
};

const useHashPage = (pages: PageData[]) => {
  const params = useParams();
  const hash = useHash(params);
  return hash
    ? pages.find((page) => slug(page.title) === hash.replace("#", ""))
    : undefined;
};

export function isHashSet(id?: string) {
  return !(id == null || id === "");
}

export function setHash(hash?: string) {
  window.location.hash = hash ? slug(hash) : "";
}

export default useHashPage;
