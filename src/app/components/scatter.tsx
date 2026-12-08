"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Box, Flex } from "@radix-ui/themes";
import { AspectRatio } from "@radix-ui/react-aspect-ratio";
import Image from "next/image";
import { PageData } from "@/app/types";
import { setBounds, useHover } from "@/app/stores";
import { isHashSet, useHash } from "@/app/hooks/useHashPage";
import { slug } from "@/app/util/slugUtil";
import classNames from "classnames";
import { debounce } from "@/app/util/debounce";
import PoissonDiskSampling from "poisson-disk-sampling";

const MAX_IMAGES = 15;

export function Scatter({ pages }: { pages: PageData[] }) {
  const hash = useHash();
  const { slug: hoverSlug, recentHovers } = useHover();
  const hasHash = isHashSet(hash) || pages.length === 1;
  const htmlRef = useRef<Record<string, Element | null>>({});
  const selfRef = useRef<HTMLDivElement | null>(null);
  const [positions, setPositions] = useState<{ x: number; y: number }[]>(
    Array(MAX_IMAGES).fill({ x: 0, y: 0 }),
  );

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const setImagePositions = useCallback(
    debounce(() => {
      if (htmlRef.current == null || selfRef.current == null) return;
      const { clientWidth, clientHeight } = selfRef.current;

      const img = htmlRef.current[Object.keys(htmlRef.current)[0]];
      if (img == null) return;
      const { clientWidth: imgWidth, clientHeight: imgHeight } = img;

      const width = clientWidth - imgWidth;
      const height = clientHeight - imgHeight;
      const minDist = Math.max(imgWidth, imgHeight);
      let mult = 1.2;
      let storedMult = mult;
      let possiblePoints: { x: number; y: number }[] = [];

      // Very rough. The idea is to generate points and pick the ones that are the most dispersed
      for (let i = 0; i < 5; i++) {
        const dist = minDist * mult;
        const pds = new PoissonDiskSampling({
          shape: [width, height],
          minDistance: dist,
          maxDistance: dist * 1.1,
          tries: 30,
        });
        const points = pds.fill().map(([x, y]: number[]) => ({ x, y }));
        if (
          possiblePoints.length === 0 || // Base case
          (possiblePoints.length === points.length && storedMult > mult) || // Larger distance if all else equal
          (possiblePoints.length < pages.length &&
            possiblePoints.length < points.length) || // More points if current isn't sufficient
          (points.length >= pages.length &&
            possiblePoints.length > points.length) // Fewer points if possible
        ) {
          possiblePoints = points;
          storedMult = mult;
        }

        mult =
          points.length >= pages.length
            ? mult * 1.1
            : (mult = Math.max(mult / 2, 1));
      }
      setPositions(possiblePoints);
    }, 100),
    [pages],
  );

  // Stores references to each image
  useEffect(() => {
    const bounds: Record<string, Element> = {};
    Object.keys(htmlRef.current).forEach((key) => {
      const el = htmlRef.current[key];
      if (el) bounds[key] = el;
    });
    setBounds(bounds);
  }, []);

  useEffect(() => {
    window.addEventListener("resize", setImagePositions);
    setImagePositions();
    return () => {
      window.removeEventListener("resize", setImagePositions);
    };
  }, [setImagePositions]);

  return (
    <Flex className={"fill"} position={"absolute"} ref={selfRef} flexGrow={"1"}>
      {pages.map((page, i) => {
        const { x, y } = positions[i % positions.length];
        return (
          <Flex
            className={classNames(
              {
                invisible: hasHash,
                "scatter-hidden":
                  !hasHash &&
                  (recentHovers.length === 0 ||
                    !recentHovers.includes(slug(page.title))),
                "float-1": hoverSlug === slug(page.title),
                "float-2": hoverSlug !== slug(page.title),
              },
              "fade-opacity",
              "circle",
            )}
            position={"absolute"}
            width={"40%"}
            maxWidth={"270px"}
            key={i}
            bottom={`${y}px`}
            left={`${x}px`}
            align={"center"}
            justify={"center"}
          >
            <AspectRatio ratio={1}>
              {page.previewImage && (
                <Image
                  ref={(ref) => {
                    htmlRef.current[slug(page.title)] = ref;
                  }}
                  src={page.previewImage.url}
                  alt={`${page.title} thumbnail`}
                  fill={true}
                />
              )}
              <Box className={"blurred-edge "} />
            </AspectRatio>
          </Flex>
        );
      })}
    </Flex>
  );
}
