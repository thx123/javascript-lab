export const icon = (path, size = 14) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;

export const externalIcon = (size = 11) => icon("M4 16 16 4 M5 4H16V15", size);
export const arrowRight = icon("M3 10H17M11 4L17 10 11 16", 12);
export const arrowLeft = icon("M17 10H3M9 4L3 10 9 16", 16);
export const arrowUp = icon("M10 17V3M4 9L10 3 16 9", 13);
export const chevronDown = icon("M4 7 10 13 16 7", 12);
export const book = icon("M4 3h12v14H4z M7 7h6M7 11h3", 14);
export const cross = icon("M5 5L15 15M15 5L5 15", 15);
export const play = icon("M6 3L17 10 6 17Z", 13);
export const restart = size => icon("M3 8a7 7 0 1 1 1 7M3 3V8H8", size);

export const themeIcons = {
  dark: icon("M16.8 13.4A7.6 7.6 0 0 1 6.6 3.2 7.6 7.6 0 1 0 16.8 13.4Z", 17),
  light: icon(
    "M14 10A4 4 0 1 0 6 10A4 4 0 1 0 14 10 M10 1V3M10 17V19M1 10H3M17 10H19M3.5 3.5L5 5M16.5 3.5L15 5M3.5 16.5L5 15M16.5 16.5L15 15",
    17,
  ),
  system: icon("M2 3H18V14H2Z M10 14V17M6 17H14", 17),
};
