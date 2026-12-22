/** Ścieżka do pliku z public/ z uwzględnieniem basePath (np. GitHub Pages w podkatalogu). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
