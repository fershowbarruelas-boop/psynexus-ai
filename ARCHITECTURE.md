# Architecture
## Implemented in 0.1.0
Static HTML/CSS, JavaScript core, synthetic fixtures, in-memory review state, JSON export. No remote dependencies. Data flow: fixture → observable excerpt → clinician review → local export. No model is included.
## Proposed
Consent gate → local audio capture → transcription with confidence and speaker correction → acoustic feature extraction → evidence-linked observations with abstention → clinician workspace. Separate identity vault from session data; encrypt storage and transport; access control, audit and deletion. Models must be versioned; evaluate each language, recording condition and population independently. Video and physiological signals are optional research only, not truth or mental state detectors.
## Data contract
Each observation includes source excerpt, timestamp, type, provenance, review status. Model observations in later versions must include uncertainty, missing inputs and model version. Clinical decisions remain separate. No aggregate suicide or deception score.

## Cortex 0.2.0
Browser audio file or microphone → decoded PCM → channel average → 100 ms signal windows → RMS, peak, zero crossings and low-energy duration → local JSON. Consent gate and session reset; no application network calls or persistent session storage. Manual transcript is unverified. No automatic transcription or emotional inference.

## 0.3.0 research extension
`research.html` loads `src/research.js` locally. `analyze` returns literal matches with offsets, and `compare` returns weekday terms for manually chosen fictional statements. Neither implements clinical inference. No network or persistence in this module.

## Foundation Plus 0.4.0
Proposed 48-layer / 394-module architecture: see docs/MASTER_SCOPE.md and docs/SCOPE_REGISTER.csv. Future patient, clinical, wearable and support-network workflows are documented in docs/CARE_WORKFLOWS.md and docs/DATA_GOVERNANCE.md. No new runtime implementation in this release.
