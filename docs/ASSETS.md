# Сторонние материалы и лицензии

| Что | Где в проекте | Источник и лицензия |
|---|---|---|
| Шрифт печати на бирке — Barlow Condensed | npm `@fontsource/barlow-condensed` | The Barlow Project Authors, SIL Open Font License 1.1 |
| Шрифты интерфейса — Wix Madefor Display, Onest, Playfair Display, IBM Plex Mono | npm `@fontsource*` | SIL Open Font License 1.1 |
| 3D-движок three.js | npm `three` | MIT |
| Распознавание цифр на телефоне — tesseract.js и модель `eng` (tessdata 4.0.0) | `frontend/public/ocr/` | Apache License 2.0 |
| 3D-модель коровы | `frontend/public/models/cow.glb` | glTF 2.0; окрас, размер по возрасту и бирка с номерами рисуются кодом (`src/stage/coat.ts`, `src/stage/earTag.ts`) |

Ушная бирка (форма, бортик, замок, печать номера, износ) строится кодом в `frontend/src/stage/earTag.ts`, отдельных файлов у неё нет.
Примеры снимков для скана (`frontend/public/scan/`) сняты с этой бирки.
