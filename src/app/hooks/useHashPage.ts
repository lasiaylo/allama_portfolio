"use client";

import { useEffect, useState } from "react";
import { PageData } from "@/app/types";
import { slug } from "@/app/util/slugUtil";

const useHashPage = (pages: PageData[]) => {
  const [hash, setHash] = useState(
    typeof window !== "undefined" ? window.location.hash : "",
  );
  useEffect(() => {
    const onHashChanged = () => setHash(window.location.hash);
    const { pushState, replaceState } = window.history;
    window.history.pushState = function (...args) {
      pushState.apply(window.history, args);
      setTimeout(() => setHash(window.location.hash));
    };
    window.history.replaceState = function (...args) {
      replaceState.apply(window.history, args);
      setTimeout(() => setHash(window.location.hash));
    };
    window.addEventListener("hashchange", onHashChanged);
    return () => {
      window.removeEventListener("hashchange", onHashChanged);
    };
  }, []);
  const formattedHash = hash.replace("#", "");
  return hash
    ? pages.find((page) => slug(page.title) === formattedHash)
    : undefined;
};

export default useHashPage;
