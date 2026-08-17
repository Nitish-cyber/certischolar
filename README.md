# CertiScholar
### AI-Assisted Certificate Verification & Scholarship Recommendation System

> **Product Tagline**: Document Processing. Transparent Verification. Explainable Scholarship Decisions.  
> **Institutional Scope**: An AI-assisted platform for extracting, validating, and reviewing student academic documents while making scholarship eligibility transparent, explainable, and auditable.

---

## 🏛️ Regulatory & Product Positioning
> **Important Disclaimer**: *OCR and consistency checks support document review but do not independently establish document authenticity. This platform is an AI-assisted decision-support system designed for institutional verification officers and scholarship committees.*

---

## 🔄 Core End-to-End Workflow Pipeline
```
UPLOAD → CLASSIFICATION → OCR / TEXT EXTRACTION → FIELD EXTRACTION → CONFIDENCE SCORING
   ↓
DATA VALIDATION → CONSISTENCY CHECK → AUTHORISED VERIFICATION → SCHOLARSHIP RULE EVALUATION
   ↓
EXPLAINABLE RECOMMENDATION → REVIEW / APPROVAL → REPORT DOSSIER → IMMUTABLE AUDIT TRAIL
```

---

## 🚀 Key Features

1. **Interactive Document Viewer & Spatial OCR Bounding Boxes**:
   - High-fidelity visual marksheet / certificate inspection.
   - Synchronized spatial OCR bounding boxes with confidence levels (High $\ge 90\%$, Medium $70-89\%$, Low $< 70\%$).
   - Zoom in/out, fit-to-width, layer toggle, and 90-degree rotation.

2. **Academic Calculation Verification (84.2% vs 83.5%)**:
   - Arithmetic recalculation summing individual subject marks ($82 + 91 + 76 + 88 + 84 = 421 / 500 = 84.20\%$).
   - Automated discrepancy detection against printed paper mark ($83.5\%$), flagging $+0.7\%$ typographical anomaly.
   - Officer resolution workspace with mandatory audit justification.

3. **Simulated Authorised Provider Verification**:
   - Simulated integration with University Credential Registry & National Gateway.
   - SHA-256 cryptographic hash validation and official registry record matching (`NIAT-2026-X99-VERIFIED`).

4. **Explainable Scholarship Recommendations**:
   - 5-point plain-language rationale breakdown explaining exactly why a student qualifies.
   - Deterministic boolean rule engine (AND/OR conditions).
   - Officer sign-off with celebratory visual feedback.

5. **12-Step Guided Authority Walkthrough (Presentation Mode)**:
   - Structured 5–10 minute demonstration sequence designed for Deans, Examination Offices, and Scholarship Committees.

6. **4 Simulated User Roles (Role Switcher)**:
   - **Student**: Priya Sharma (Upload, track, review eligibility).
   - **Verification Officer**: Rajesh Verma (Inspect OCR, correct discrepancies, resolve calculations).
   - **Scholarship Officer**: Dr. Aruna Sengupta (Review recommendations, approve awards).
   - **Administrator**: Institutional IT Cell (Configure thresholds, rule engines, audit logs).

7. **Official Institutional Dossiers & Immutable Audit Trail**:
   - Print-ready PDF reports (`@media print` stylesheet) and CSV export.
   - Chronological immutable audit trail with actor IDs, timestamps, before/after diffs, and SHA-256 hashes.

---

## 🛠️ Technology Stack
- **Frontend Framework**: React 18
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 3
- **Navigation**: React Router 6
- **Visual Analytics**: Recharts
- **Icons & Animation**: Lucide React, Canvas Confetti

---

## 💻 Getting Started Locally

```bash
# Clone the repository
git clone https://github.com/Nitish-cyber/certischolar.git
cd certischolar

# Install dependencies
npm install

# Run the development server
npm run dev

# Build for production
npm run build
```

---

## 📄 License
This project is developed for institutional academic verification demonstration purposes.
