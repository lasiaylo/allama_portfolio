import slugify from "slugify";

export function slug(string: string) {
  return slugify(string, { replacement: "-", lower: true });
}
