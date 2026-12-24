import slugify from "slugify"
export const formatDate = (date: Date | string): string => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "2-digit",
  });
};

export const generateSlug = (text: string) => {
  return slugify(text, { lower: true, strict: true})
}