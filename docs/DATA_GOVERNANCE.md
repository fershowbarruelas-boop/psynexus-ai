# Proposed data and security governance
Separate identifiers, clinical records, device records, audio, location and consent. Use least privilege, per-recipient scopes, encryption at rest/in transit, MFA for professionals, access audit, retention controls and revocation. Patient may stop capture, withdraw future sharing, request correction or deletion subject to applicable clinical record law. No advertising, covert surveillance, employment screening, truth scoring or training on patient data by default. No real data in public repository, logs, fixtures or issue reports.

## Candidate record contracts
- Measurement: patient pseudonym, metric, value, unit, observed_at, received_at, device/model, sample interval, quality, context, permission version. Missing or stale samples retain explicit status. Do not combine incompatible HRV methods or devices without validation.
- Self-report: literal experience, optional patient-selected intensity and timestamp, not a model probability.
- Observation: evidence excerpt, modality, model/rule version, uncertainty, limitations, review status, correction history.
- Strategy: author, version, patient approval, effective dates, allowed steps, contraindications, escalation, revocation.
- Report: time window, sources, coverage, authorized recipient, review status, delivery status; no inferred clinical facts.
- Location: coordinates, accuracy, measured_at, consent, purpose, recipient and expiry. No continuous tracking by default.
- Alert: reason, evidence, recipient scopes, send/receive/ack timestamps, fallback and human closure. No medical risk probability.

## Wearables
Apple HealthKit and Android Health Connect are candidate interfaces. Access depends on permissions, OS, device, region, background restrictions and sync; no guaranteed live stream. Capture heart rate/resting HR, HRV, respiratory rate, SpO2, sleep timing/duration/estimated stages, activity, temperature, compatible BP/ECG, EDA, falls and device status when supported. Track wear time and coverage; distinguish sensor estimates from medical-grade measurements. Clinician-defined review criteria must be validated and contextualized. Never infer anxiety, suicide risk or truth from biometrics alone. No automated medication adjustment.

References: https://developer.apple.com/documentation/healthkit/data-types ; https://developer.android.com/health-and-fitness/health-connect/data-types
