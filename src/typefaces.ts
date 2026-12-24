export const faces = [
  ["Studio Geometric", "Handwriting", 400],
  ["Space Grotesk", "Sans", 700],
  ["Playfair Display", "Serif", 700],
  ["Bebas Neue", "Display", 400],
  ["Pacifico", "Handwriting", 400],
  ["Space Mono", "Mono", 700],
  ["Manrope", "Sans", 800],
  ["Outfit", "Sans", 700],
  ["Montserrat", "Sans", 800],
  ["Poppins", "Sans", 700],
  ["Raleway", "Sans", 700],
  ["Sora", "Sans", 700],
  ["Anton", "Display", 400],
  ["Oswald", "Display", 600],
  ["Archivo Black", "Display", 400],
  ["Bungee", "Display", 400],
  ["Fredoka", "Display", 600],
  ["DM Serif Display", "Serif", 400],
  ["Cinzel", "Serif", 700],
  ["Lora", "Serif", 700],
  ["Bodoni Moda", "Serif", 700],
  ["Caveat", "Handwriting", 700],
  ["Dancing Script", "Handwriting", 700],
  ["Satisfy", "Handwriting", 400],
  ["IBM Plex Mono", "Mono", 600],
  ["JetBrains Mono", "Mono", 700],
].map(([name, category, weight]) => {
  const id = String(name).toLowerCase().replaceAll(" ", "-");
  return {
    name: String(name),
    category: String(category),
    weight: Number(weight),
    id,
    url: "/typefaces/" + id + (id === "studio-geometric" ? ".ttf" : ".woff2"),
  };
});
export const systemFaces = [
  "Arial",
  "Georgia",
  "Verdana",
  "Impact",
  "Courier New",
];
export function displayName(id: string, file?: File) {
  return (
    file?.name.replace(/\.(ttf|otf|woff2?)$/i, "") ||
    faces.find((f) => f.id === id)?.name ||
    id
  );
}
export const family = (id: string) =>
  systemFaces.includes(id) ? '"' + id + '",sans-serif' : "qrc-" + id;
