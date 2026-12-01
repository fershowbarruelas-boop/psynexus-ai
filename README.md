# PSYNEXUS AI | Foundation Plus v0.4.0
**Understanding the human mind. Connecting care. Protecting life.**

[Español](README_ES.md) · [Research scope](docs/MASTER_SCOPE.md) · [Safety](CLINICAL_SAFETY.md) · [Roadmap](ROADMAP.md)

PSYNEXUS AI is an independent, early-stage open-source research initiative investigating how multimodal AI, patient-reported experiences, wearable data and clinician-authored therapeutic plans could support mental health care between appointments. It seeks to connect patients, psychotherapists, physicians and trusted support networks without replacing professional judgment or patient autonomy.

**Research prototype only. Not a medical device validated for clinical use, not a crisis service, and not suitable for real patient data. No autonomous diagnosis, lie detection or suicide prediction. No live alerts or monitoring.**

## Why it exists
A consultation provides a limited snapshot of a person's experience. Between appointments, people may encounter distress, sleep disruption, interpersonal conflict or difficulties applying strategies agreed with their therapist. Clinicians may lack structured context about these experiences. PSYNEXUS proposes a consent-driven bridge between everyday life and professional care, studying whether accessible technology can help people recall their own coping tools, communicate what happened and obtain human support when needed.

## Proposed ecosystem
| System | Intended role |
|---|---|
| LIFE / VOICE | Patient-initiated voice or text diary, conversational emotional support and voluntary self-reports. |
| CONTINUUM / TOOLKIT | Patient-agreed, clinician-authored coping plans, personalized tools and versioned therapeutic memory. |
| CLINICAL | Professional workspace, reviewable session reports and bidirectional care. |
| CORTEX | Local audio processing, future transcription and speaker separation. |
| SENTIA | Experimental affective signal research, not mind reading. |
| VERITAS | Evidence-linked narrative clarification, never deception scoring. |
| GUARDIAN / SENTINEL | Crisis expression review, manual SOS and planned human escalation. |
| CIRCLE / LOCATOR | Authorized clinicians, family and friends; minimal notifications and temporary location sharing. |
| SENSE / WATCH | Candidate native mobile and wearable integrations. |
| PULSE / VITALIS | Physiological observations, daily reports and individual longitudinal trends. |
| SOMNUS | Sleep duration, estimated stages, regularity and subjective rest. |
| PSYCHE / HORIZON | Methodology-adaptive tools and independent scientific validation. |

## Intended patient journey
1. A patient chooses to record or speak, with clear recording and sharing controls.
2. A future conversational model listens, summarizes the experience and offers voluntary support grounded in the active clinician-approved plan. It must not invent instructions or modify treatment.
3. The patient can review a report separating their words, self-reported emotion ratings, observable signal features, uncertain model observations and available device measurements.
4. The authorized clinician receives a secure per-event report or digest according to consent and care plan. A daily digest includes both ordinary observations and unusual changes, plus missing-data coverage; weekly and pre-visit reports show longitudinal trends.
5. Explicit safety concerns or an SOS request invoke a separately configured human response pathway. Immediate danger requires direct access to local emergency assistance, without waiting for a clinician or AI response. No inferred suicide probabilities or blanket risk classifications.
6. Clinicians can update personalized strategies collaboratively with the patient. Trusted contacts receive only the minimum authorized information; delivery, acknowledgment and action are separate states.

## What we hope to study
- Audio, language, self-report, optional video, wearable physiology and clinical observations; never infer truth or a hidden mental state as fact.
- Emotional expressions including sadness, joy, fear, anger, frustration, stress, anxiety, loneliness, hope and vulnerability as communicated by the person. Distinguish observable features and self-reports from experimental interpretations.
- Personalized tools across CBT, ACT, DBT, humanistic, psychodynamic, systemic, Gestalt and other clinician-selected approaches. For example, a person experiencing an urge to contact an ex-partner can voluntarily revisit their own agreed coping plan without AI deciding their relationship choices.
- Heart rate, resting heart rate, HRV, respiratory rate, SpO2, available ECG/blood pressure, temperature, activity, sleep duration and estimated stages, subject to hardware, permissions, sampling and quality limits. No absence of data is treated as stability; physiological changes are nonspecific.
- Human-supervised crisis assistance and care coordination, including authorized support networks and geolocation with timestamp and accuracy. No covert tracking or automatic disclosure to unsafe contacts.

## What actually works today
This release expands the documentation and candidate architecture, not the clinical capabilities. It preserves the v0.3.0 local browser labs:
- `index.html`: fictional session review with illustrative therapeutic lenses.
- `cortex.html`: audio import and browser microphone workflow, local acoustic calculations (RMS, peak, zero crossings and low-energy windows); microphone hardware verification pending. Only synthetic or authorized non-clinical test audio.
- `research.html`: literal phrase matching and weekday-term comparison with evidence offsets; no learned AI model, clinical inference or genuine contradiction detection.
- Node.js unit tests and GitHub Actions workflow. See `docs/TEST_RESULTS_040.txt` for this release's local execution evidence.

**Not implemented:** conversational AI, automatic transcription, native apps, wearable APIs, patient database, geolocation, clinical dashboards with real data, live messaging, actual alerts, therapist plan execution, clinical validation. The 48 layers and 394 candidate modules are a planning inventory with overlaps to resolve, not completed features.

## Run locally
Open `index.html` or `research.html` in a modern browser. For the audio lab, serve the repository locally: `python3 -m http.server 8000 --bind 127.0.0.1`, then open `http://localhost:8000/cortex.html`. Use fictional data only. Audio limits: 20 MiB / 120 seconds. No external account or AI API key is required for the existing labs.

Run tests (Node.js 18+):
```sh
node --test tests/*.test.js
```

## Research, safety and collaboration
We seek contributors in software engineering, clinical psychology, psychiatry, human factors, accessibility, data security and research methodology. No clinical partners, adoption metrics or effectiveness claims are asserted. Clinical deployment is gated on professional leadership, ethics and regulatory review, privacy and security assessments, independent validation and staffed response pathways. See [scientific framework](SCIENTIFIC_FRAMEWORK.md), [care workflows](docs/CARE_WORKFLOWS.md), [validation](docs/VALIDATION_PLAN.md), [data governance](docs/DATA_GOVERNANCE.md) and [contributing](CONTRIBUTING.md).

Apache-2.0 license. Never commit patient records, real health data, credentials or private recordings. The name is a working title; trademark clearance is pending.
