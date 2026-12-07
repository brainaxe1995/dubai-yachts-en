export declare function toCard(post: unknown): Record<string, unknown>;
export declare function blogCardsPlugin(): {
  name: string;
  enforce: "pre";
  configResolved(config: { root: string }): void;
  resolveId(source: string, importer?: string): string | null;
  load(this: { addWatchFile(file: string): void; warn(message: string): void }, id: string): string | null;
};
