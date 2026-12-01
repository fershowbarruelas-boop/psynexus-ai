# PSYNEXUS AI | Research 0.3.0
Open-source research prototype for psychological assistance and human safety.

**Not a clinical device. Synthetic examples only. No diagnosis, deception detection or suicide prediction.**

Open `index.html` in a modern browser. No installation, network, account, microphone or patient information required. Select a fictional scenario and therapeutic lens, explore the transcript, mark observations for review and export a synthetic report. No information is persisted by the application.

Run technical tests: `node --test tests/core.test.js` (Node 18+). Apache-2.0 license. See VISION.md, ARCHITECTURE.md and CLINICAL_SAFETY.md.

## Español
Prototipo experimental de apoyo psicológico. Abra index.html. Utilice exclusivamente escenarios ficticios. Las observaciones son etiquetas didácticas predefinidas, no resultados de un modelo de IA. No se ha validado clínicamente. No sustituye evaluación profesional ni atención de urgencias.

## CÓRTEX 0.2.0
Open `cortex.html` for the local audio lab. For microphone access, start `python -m http.server 8000 --bind 127.0.0.1` and visit http://localhost:8000/cortex.html. Use only synthetic or authorized non-clinical test recordings. Audio decoding is browser-dependent; maximum 20 MiB and 120 seconds. Manual transcript only. No AI models or automatic diarization included. Run `node --test tests/*.test.js`.

## Research release 0.3.0 (SENTIA / VERITAS / GUARDIAN)
Open `research.html` for a local bilingual literal-text matching lab, using fictional transcripts only. It highlights exact expressions, preserves text offsets, and compares weekday terms between two manually selected statements. It is not a trained AI system, does not infer emotions or deception, and cannot assess or predict suicide risk. False positives and false negatives are expected. No data leaves this application. Browser UI not end-to-end tested. Run `node --test tests/*.test.js` for reproducible unit tests. Earlier Genesis and Cortex labs remain available. See `docs/RELEASE_030.md` for scope and limitations.
