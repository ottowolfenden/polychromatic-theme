type IconDef = {
    svg: string;
    colour: string;
    purpose: { fileNames?: string[]; fileExtensions?: string[]; languageIds?: string[] };
};

type Mode = "light" | "dark";
