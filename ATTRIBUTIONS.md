# Attributions and licenses

This document covers third-party resources included in the public release candidate. It does not license the portfolio's authored text or original diagram composition.

## Archify

The eight interactive diagrams use the [Archify](https://github.com/tt-a1i/archify) standalone viewer and renderer. The bundled Archify release identifies its current code as **Apache License 2.0**, while preserving historical MIT grants and separate third-party terms. Its origin and copyright notices credit tt-a1i (Archify) and Cocoon AI. This package includes the corresponding texts:

- [Apache License 2.0](licenses/ARCHIFY-LICENSE)
- [Archify NOTICE](licenses/ARCHIFY-NOTICE)
- [Historical MIT notice](licenses/ARCHIFY-LICENSE-MIT)
- [Third-party notices](licenses/ARCHIFY-THIRD_PARTY_NOTICES.md)

The generated HTML files also carry Archify's embedded software notices. **Modification notice:** the eight generated viewer HTML files were supplemented with the shared EN/ES language selector, stylesheet and script. The Archify viewer runtime and diagram interaction code were otherwise retained.

## JetBrains Mono

Archify's generated HTML and SVG exports embed subsets of **JetBrains Mono** as WOFF2 data. JetBrains Mono is distributed under the **SIL Open Font License 1.1**. The font copyright and full license text are included in [JetBrainsMono-OFL.txt](licenses/JetBrainsMono-OFL.txt). See the [JetBrains Mono project](https://github.com/JetBrains/JetBrainsMono) and the [Google Fonts source](https://github.com/google/fonts/tree/main/ofl/jetbrainsmono).

The landing page names `Inter` first in a CSS fallback stack but ships no Inter font file or remote font request. It otherwise uses browser and operating-system fonts. The EN/ES flags are Unicode characters rendered by the user's system; no flag images are bundled.

## Icons, marks and other resources

The diagrams use Archify's generated vector symbols. The full Archify third-party notice is retained above. The authored Archify specifications do not select brand marks. No commercial game assets, screenshots, scenes, builds or source files are included. External links to GitHub and LinkedIn profiles are navigation links, not embedded resources.

Brand names and trademarks remain with their respective owners; their appearance does not imply endorsement.
