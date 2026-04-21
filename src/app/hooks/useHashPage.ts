"use client";

import { useEffect, useState } from "react";
import { slug } from "@/app/util/slugUtil";
import { usePathname } from "next/navigation";
import { PageData } from "@/app/types";

export const useHash = () => {
  const currTab = slug(usePathname());
  const [hash, setHash] = useState("");
  useEffect(() => {
    setHash(window.location.hash);

    const onHashChanged = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChanged);
    return () => {
      setHash("");
      window.removeEventListener("hashchange", onHashChanged);
    };
  }, [currTab]);
  return slug(hash);
};

export function getPageForHash(pages: PageData[], hash: string | undefined) {
  return pages.find((page) => slug(page.title) === hash);
}

export function isHashSet(id?: string) {
  return !(id == null || id === "");
}

export function setHash(hash?: string) {
  window.location.hash = hash ? slug(hash) : "";
}
