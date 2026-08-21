# Survey Version Comparison: v1.0.0 vs v1.1.0

This document serves as the authoritative literal questionnaire parity and version comparison reference for the **Online Survey of Mental Health Needs, Services and Integration within ART Services**.

---

## 1. Version Overview

| Property | Version 1.0.0 (Historical / Frozen) | Version 1.1.0 (Current Published) |
| :--- | :--- | :--- |
| **Form ID** | `art-centre-mental-health` | `art-centre-mental-health` |
| **Form Version** | `1.0.0` | `1.1.0` |
| **Target Audience** | ART Centre Doctors (SMO/MO) & Counsellors | ART Centre Doctors (SMO/MO) & Counsellors |
| **Status** | Immutable Historical | Active Published |
| **Lookup Version** | `2026.1.0` | `2026.1.0` |
| **Export Manifest Columns** | 50 Columns (Fixed) | 50 Columns (Fixed) |

---

## 2. Text Simplification Rules

Across all multi-select questions (Q6, Q7, Q8, Q9, Q11, Q12, Q17):
- **v1.0.0 instruction label**: `(Select all that apply)`
- **v1.1.0 instruction label**: `(You may select more than one option)`

This wording is enforced consistently in the form renderer, review screen, accessible ARIA descriptions, and data dictionaries.

---

## 3. Question-by-Question Comparison

### Question 5: Prevalence
- **v1.0.0 Options**:
  1. `very_common` — Very common (81–100% of patients)
  2. `common` — Common (61–80% of patients)
  3. `moderately_common` — Moderately common (41–60% of patients)
  4. `uncommon` — Uncommon (21–40% of patients)
  5. `rare` — Rare (1–20% of patients)
  6. `not_seen` — Not seen / None (0%)
  7. `dont_know` — Do not know / Unsure
- **v1.1.0 Options**:
  1. `very_common` — **Very common (More than 25%)**
  2. `common` — **Common (6–25%)**
  3. `uncommon` — **Uncommon (1–5%)**
  4. `rare` — **Rare (Less than 1%)**
  5. `unable_to_estimate` — **Unable to estimate**

---

### Question 10: Impact Matrix
- **Matrix Rows (Unchanged in both versions)**:
  1. `row_adherence` — ART adherence
  2. `row_retention` — Retention in HIV care
  3. `row_timely_initiation` — Timely ART initiation
  4. `row_appointment_attendance` — Attendance at scheduled appointments
  5. `row_viral_suppression` — Viral suppression and treatment outcomes
  6. `row_quality_of_life` — Overall quality of life
- **v1.0.0 Response Columns**:
  - `col_no_impact` — No impact
  - `col_slight_impact` — Slight impact
  - `col_moderate_impact` — Moderate impact
  - `col_major_impact` — Major impact
  - `col_very_major_impact` — Very major impact
  - `col_unable_to_assess` — Unable to assess
- **v1.1.0 Response Columns (Simplified to 4 options)**:
  - `col_no_impact` — **No impact**
  - `col_moderate_impact` — **Moderate impact**
  - `col_major_impact` — **Major impact**
  - `col_dont_know` — **I don’t know**
  *(Removed: Slight impact, Very major impact, Unable to assess)*

---

### Question 11: Identification Approaches
- **v1.0.0 Options**:
  - `routine_clinical_enquiry_doctor` — Routine clinical enquiry by a doctor
  - `assessment_by_art_counsellor` — Assessment by an ART Counsellor
  - `routine_use_screening_tool` — Routine use of a structured screening tool
  - `formal_psychiatric_assessment` — Formal psychiatric or mental health assessment
  - `client_self_report` — Client self-report or unsolicited disclosure
  - `concerns_when_apparent` — Concerns are identified only when they become apparent
  - `no_routine_approach` — No routine or standardised approach is in place
  - `other` — Other (Please specify)
- **v1.1.0 Options (Consolidated to 5 options)**:
  1. `assessment_by_doctor_or_counsellor` — **Assessment by Doctor/Counsellor**
  2. `structured_screening_tool` — **Routine use of a structured screening tool**
  3. `client_self_report_unsolicited` — **Client self-report or unsolicited disclosure**
  4. `no_routine_or_standardised_approach` — **No routine or standardised approach is in place**
  5. `other` — **Other (Please specify)**

---

### Question 13: Confidence Matrix
- **Matrix Rows (Unchanged in both versions)**:
  1. `row_recognising_common` — Recognising common conditions (e.g. depression, anxiety, substance use)
  2. `row_identifying_suicide_risk` — Identifying suicide/self-harm or urgent risks
  3. `row_triaging_specialist` — Identifying and triaging clients needing specialist assessment
- **v1.0.0 Response Columns**:
  - `col_not_confident` — Not at all confident
  - `col_slightly_confident` — Slightly confident
  - `col_moderately_confident` — Moderately confident
  - `col_very_confident` — Very confident
  - `col_extremely_confident` — Extremely confident
  - `col_not_part_of_role` — Not part of my role
- **v1.1.0 Response Columns (Simplified to 3 options)**:
  - `col_not_at_all_confident` — **Not at all confident**
  - `col_very_confident` — **Very confident**
  - `col_dont_know` — **I don’t know**
  *(Removed: Slightly confident, Moderately confident, Extremely confident, Not part of my role)*

---

### Question 14: Service Adequacy
- **v1.0.0 Options**:
  - `highly_adequate` — Highly adequate
  - `adequate` — Adequate
  - `inadequate` — Inadequate
  - `no_services_available` — No mental health services available
  - `unable_to_assess` — Unable to assess
- **v1.1.0 Options (Consolidated to 4 options)**:
  1. `adequate` — **Adequate**
  2. `inadequate` — **Inadequate**
  3. `no_services_available` — **No mental health services available**
  4. `dont_know` — **I don’t know**
  *(Removed: Highly adequate, Unable to assess)*

---

### Section 6: Recommendations
- **v1.0.0 Structure**:
  - `q19_rec1`: 18.1 Recommendation 1 (**Required**)
  - `q19_rec2`: 18.2 Recommendation 2 (**Required**)
  - `q19_rec3`: 18.3 Recommendation 3 (**Required**)
- **v1.1.0 Structure**:
  - `q19_recommendation`: Recommendation (**Optional open text**)
  - *Recommendation 2 and 3 removed completely.*
  - *No mandatory validation required.*

---

## 4. Google Sheets Export Mapping Parity

| Column Index | Header in Sheet | v1.0.0 Mapping | v1.1.0 Mapping |
| :--- | :--- | :--- | :--- |
| **Col 6** | `Form Version` | `'v1.0.0'` | `'v1.1.0'` |
| **Col 18** | `Q5 Prevalence` | `81–100%`, etc. | `More than 25%`, `6–25%`, etc. |
| **Col 26-31** | `Q10 Matrix Columns` | 6 possible ratings | 4 possible ratings (*No impact*, *Moderate impact*, *Major impact*, *I don’t know*) |
| **Col 32** | `Q11 Approaches` | 7 options | 5 options (*Assessment by Doctor/Counsellor*, etc.) |
| **Col 36-38** | `Q13 Matrix Columns` | 6 possible ratings | 3 possible ratings (*Not at all confident*, *Very confident*, *I don’t know*) |
| **Col 39** | `Q14 Service Adequacy` | 5 options | 4 options (*Adequate*, *Inadequate*, *No services*, *I don’t know*) |
| **Col 45** | `Q19 Recommendation / Recommendation 1` | `answers.q19_rec1` | `answers.q19_recommendation` |
| **Col 46** | `Q19 Recommendation 2 (v1.0.0)` | `answers.q19_rec2` | `""` (Empty string) |
| **Col 47** | `Q19 Recommendation 3 (v1.0.0)` | `answers.q19_rec3` | `""` (Empty string) |

Both versions maintain exact 50-column alignment: `headers.length === values.length === 50`.
