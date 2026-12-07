declare module "*.css?raw" {
  const content: string;
  export default content;
}

// Side-effect stylesheet imports (e.g. "@volksverpetzer/ui-web/fonts.css").
declare module "*.css";
