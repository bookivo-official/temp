const publicDirectory = import.meta.env.MODE === "pages" ? "public/" : "";
export const assetRoot = import.meta.env.BASE_URL + publicDirectory;
