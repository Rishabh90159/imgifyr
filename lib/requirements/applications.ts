import type { ApplicationRequirements, ImageSpec, RequirementSet } from "./types";

/**
 * Exam and recruitment photo requirements, verified against the official
 * documents listed in each `source`. Read the rules in ./types.ts before
 * editing. When a new notification is published, add or replace the set,
 * update `lastVerified`, and update the tool's `updated` date in the registry.
 */

// ---------------------------------------------------------------- IBPS / SBI shared wording
// IBPS's three 2026 Common Recruitment Process notifications and SBI's 2026
// advertisements state the same photo and signature specification. They are
// still stored per notification, because any one of them may change.

const BANKING_PHOTO_RULES = [
  "Recent passport-style colour photograph",
  "Taken against a light-coloured, preferably white, background",
  "Look straight at the camera with a relaxed face",
  "No harsh shadows; no red-eye if flash is used",
  "If you wear glasses, no reflections and eyes clearly visible",
  "Caps, hats and dark glasses are not acceptable; religious headwear is allowed but must not cover the face",
];

const BANKING_SIGNATURE_RULES = [
  "Sign on white paper with a black ink pen",
  "Must be signed by the applicant only",
  "Signature in CAPITAL LETTERS is not accepted",
];

function bankingPhoto(): ImageSpec {
  return {
    kind: "photo",
    format: "JPG/JPEG",
    widthPx: 200,
    heightPx: 230,
    pixelBasis: "preferred",
    physical: "4.5 cm × 3.5 cm",
    aspect: 200 / 230,
    minKB: 20,
    maxKB: 50,
    rules: BANKING_PHOTO_RULES,
  };
}

function bankingSignature(): ImageSpec {
  return {
    kind: "signature",
    format: "JPG/JPEG",
    widthPx: 140,
    heightPx: 60,
    pixelBasis: "preferred",
    aspect: 140 / 60,
    minKB: 10,
    maxKB: 20,
    rules: BANKING_SIGNATURE_RULES,
  };
}

/** Left thumb impression: identical wording in IBPS CRP PO/CSA/SPL-XVI (Annexure III) and SBI PO 2026 (Annexure II). */
function bankingThumb(rules: string[]): ImageSpec {
  return {
    kind: "thumb",
    format: "JPG/JPEG",
    widthPx: 240,
    heightPx: 240,
    pixelBasis: "preferred",
    physical: "3 cm × 3 cm",
    dpi: 200,
    aspect: 1,
    minKB: 20,
    maxKB: 50,
    rules: ["Put your left thumb impression on white paper with black or blue ink", ...rules],
  };
}

/** Hand-written declaration: same size and file limits in IBPS and SBI; the wording to copy differs. */
function bankingDeclaration(rules: string[]): ImageSpec {
  return {
    kind: "declaration",
    format: "JPG/JPEG",
    widthPx: 800,
    heightPx: 400,
    pixelBasis: "preferred",
    physical: "10 cm × 5 cm",
    dpi: 200,
    aspect: 2,
    minKB: 50,
    maxKB: 100,
    rules: ["Write the declaration in English, clearly, on white paper with black ink", "Must be in your own handwriting and NOT in capital letters", ...rules],
  };
}

const IBPS_THUMB = bankingThumb([
  "No left thumb: use the right thumb; if both are missing, a finger of the left hand starting from the forefinger (the notification lists the full order), and state in the uploaded image which finger or toe was used",
]);
const IBPS_DECLARATION = bankingDeclaration([
  "Text: “I, ______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.”",
  "If you can't write, the text may be typed, with your left thumb impression below it (if you also can't sign)",
]);
const SBI_THUMB = bankingThumb(["No left thumb: you may use your right thumb"]);
const SBI_DECLARATION = bankingDeclaration([
  "Text: “I ______ (Name of the candidate), ______ (Date of Birth) hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required. The signature, photograph and left-hand thumb impression is of mine”",
]);

const IBPS_NOTES = [
  "In addition to the uploaded photograph, the application asks you to capture a live photograph with a webcam or phone.",
  "The system won't let you continue until the photograph and signature match the specification.",
];

const BANKING_LIVE_NOTE =
  "In addition to the uploaded photograph, the application asks you to capture a live photograph with a webcam or phone.";

// ---------------------------------------------------------------- IBPS

const IBPS_SETS: RequirementSet[] = [
  {
    id: "ibps-crp-po-mt-xvi",
    name: "CRP PO/MT-XVI (Probationary Officers / Management Trainees, vacancies 2027-28)",
    photo: bankingPhoto(),
    signature: bankingSignature(),
    thumb: IBPS_THUMB,
    declaration: IBPS_DECLARATION,
    notes: IBPS_NOTES,
    source: {
      title: "Notification CRP PO/MT-XVI",
      url: "https://www.ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XVI_Final_V1_30.06.2026.pdf",
      publisher: "Institute of Banking Personnel Selection (IBPS)",
      section: "Annexure III: Guidelines for Scanning and Upload of Documents",
      lastVerified: "2026-10-18",
    },
  },
  {
    id: "ibps-crp-csa-xvi",
    name: "CRP CSA-XVI (Customer Service Associates / Clerks, vacancies 2027-28)",
    photo: bankingPhoto(),
    signature: bankingSignature(),
    thumb: IBPS_THUMB,
    declaration: IBPS_DECLARATION,
    notes: IBPS_NOTES,
    source: {
      title: "Notification CRP CSA-XVI",
      url: "https://www.ibps.in/wp-content/uploads/Notification_CRP_CSA_XVI-Final.pdf",
      publisher: "Institute of Banking Personnel Selection (IBPS)",
      section: "Annexure III: Guidelines for Scanning and Upload of Documents",
      lastVerified: "2026-10-18",
    },
  },
  {
    id: "ibps-crp-spl-xvi",
    name: "CRP SPL-XVI (Specialist Officers, vacancies 2027-28)",
    photo: bankingPhoto(),
    signature: bankingSignature(),
    thumb: IBPS_THUMB,
    declaration: IBPS_DECLARATION,
    notes: IBPS_NOTES,
    source: {
      title: "Notification CRP SPL-XVI",
      url: "https://www.ibps.in/wp-content/uploads/Detailed-Notification-CRP-SPL-XVI_Final_V1_30.06.2026.pdf",
      publisher: "Institute of Banking Personnel Selection (IBPS)",
      section: "Annexure III: Guidelines for Scanning and Upload of Documents",
      lastVerified: "2026-10-18",
    },
  },
];

// ---------------------------------------------------------------- SBI

const SBI_SETS: RequirementSet[] = [
  {
    id: "sbi-po-2026-27-09",
    name: "Probationary Officers 2026 (Advertisement CRPD/PO/2026-27/09)",
    photo: bankingPhoto(),
    signature: bankingSignature(),
    thumb: SBI_THUMB,
    declaration: SBI_DECLARATION,
    notes: [BANKING_LIVE_NOTE],
    source: {
      title: "Recruitment of Probationary Officers – Advertisement No. CRPD/PO/2026-27/09",
      url: "https://sbi.bank.in/csfile/18062026_1_Detailed_Adv.2026.pdf",
      publisher: "State Bank of India, Central Recruitment & Promotion Department",
      section: "Annexure II: Guidelines for scanning and upload of photograph, signature, left-hand thumb impression and hand-written declaration",
      lastVerified: "2026-10-18",
    },
  },
  {
    id: "sbi-rs-2026-27-06",
    name: "Retired Bank Officers as Resolvers (Advertisement CRPD/RS/2026-27/06)",
    photo: { ...bankingPhoto(), physical: undefined },
    signature: bankingSignature(),
    source: {
      title: "Engagement of Retired Bank Officers as Resolvers – Advertisement No. CRPD/RS/2026-27/06",
      url: "https://sbi.bank.in/documents/77530/57941334/15042026_ADVERTISEMENT_ADV_CRPD_RS_2026_27_06.pdf/8cae2a8a-b88d-c8e4-6b34-33c49038304a",
      publisher: "State Bank of India, Central Recruitment & Promotion Department",
      section: "Photograph file type/size; Signature file type/size",
      lastVerified: "2026-10-07",
    },
  },
];

// ---------------------------------------------------------------- SSC
// SSC notices capture the photograph live in the application module and
// reject applications that photograph a pre-existing photo. Only the signature is uploaded.

const SSC_LIVE_RULES = [
  "You don't need a pre-existing photograph: the application module captures your photo when prompted",
  "Find a place with good light and a plain background",
  "Keep the camera at eye level, sit or stand directly in front of it and look straight ahead",
  "Keep your face fully inside the area marked by the camera, neither too close nor too far",
  "Don't wear a cap, mask or glasses/spectacles",
  "Never capture a photo of an existing photograph: such applications are rejected",
];

const SSC_SIGNATURE: ImageSpec = {
  kind: "signature",
  format: "JPEG/JPG",
  physical: "about 6.0 cm (width) × 2.0 cm (height)",
  aspect: 3,
  minKB: 10,
  maxKB: 20,
  rules: ["Upload a scanned signature", "Blurred or miniature signatures are rejected"],
};

const SSC_SETS: RequirementSet[] = [
  {
    id: "ssc-gd-2026",
    name: "SSC GD Constable: CAPFs, SSF and Rifleman (GD) in Assam Rifles",
    signature: {
      ...SSC_SIGNATURE,
      physical: "about 6.0 cm (width) × 2.0 cm (height) at 300 DPI",
      dpi: 300,
      rules: ["Upload a scanned signature", "Keep the signature horizontally aligned", "Blurred or miniature signatures are rejected"],
    },
    livePhotoCapture: {
      rules: [
        ...SSC_LIVE_RULES,
        "Keep your whole face inside the red rectangle the camera shows",
        "Don't wear earphones or any other device while the photo is taken",
      ],
    },
    notes: [
      "Applications submitted through Aadhaar-based authentication are not rejected on these photo and signature grounds.",
      "Without Aadhaar authentication, carry at least two recent passport-size colour photographs and an original photo ID with your date of birth to the exam hall.",
      "Candidates called for PET/PST go through biometric checks: the photo, left thumb impression and signature are matched with the data collected earlier.",
    ],
    source: {
      title: "SSC Constable (GD) notice",
      url: "https://cdn.s3waas.gov.in/s3e5841df2166dd424a57127423d276bbe/uploads/2025/12/17646730408096.pdf",
      publisher: "Staff Selection Commission (SSC)",
      section: "Paragraphs 8.3 to 8.7 and 13.9; Annexure II, Part II, items 20 and 21",
      lastVerified: "2026-11-14",
    },
  },
  {
    id: "ssc-cgle-2026",
    name: "Combined Graduate Level Examination, 2026",
    signature: SSC_SIGNATURE,
    livePhotoCapture: { rules: SSC_LIVE_RULES },
    notes: ["Applications submitted through Aadhaar-based authentication are not rejected on these photo and signature grounds."],
    source: {
      title: "Notice: Combined Graduate Level Examination, 2026",
      url: "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2025.pdf",
      publisher: "Staff Selection Commission (SSC)",
      section: "Paragraphs 9.4 to 9.6",
      lastVerified: "2026-10-07",
    },
  },
  {
    id: "ssc-chsle-2026",
    name: "Combined Higher Secondary (10+2) Level Examination, 2026",
    signature: SSC_SIGNATURE,
    livePhotoCapture: { rules: SSC_LIVE_RULES },
    notes: ["Applications submitted through Aadhaar-based authentication are not rejected on these photo and signature grounds."],
    source: {
      title: "Notice: Combined Higher Secondary (10+2) Level Examination, 2026",
      url: "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_chsle_2026.pdf",
      publisher: "Staff Selection Commission (SSC)",
      section: "Paragraphs 9.4 to 9.6",
      lastVerified: "2026-10-07",
    },
  },
];

// ---------------------------------------------------------------- RRB
// RRB's NTPC 2026 notices (CEN 06/2026 Graduate, CEN 07/2026 Under Graduate) capture the photo live
// and accept no uploaded photograph; only the signature is uploaded. Both notices use identical wording.

const RRB_LIVE_RULES = [
  "No pre-existing photograph is uploaded: the application captures a live photo with your computer's webcam or your phone's front camera",
  "Use a pure plain white background; plain, preferably dark, clothes keep contrast with it",
  "Keep the camera at eye level, sit or stand directly in front of it and look straight ahead with a neutral expression",
  "Your head should take up at least 50% of the photo; elbows and anything below the chest must not be visible",
  "No cap, mask or glasses/spectacles; hair or cloth must not cover the face",
  "Eyes fully open; you can preview and retake the photo until the application is submitted",
];

const RRB_SIGNATURE: ImageSpec = {
  kind: "signature",
  format: "JPG/JPEG",
  widthPx: 140,
  heightPx: 60,
  pixelBasis: "minimum",
  physical: "fits the 35 mm × 20 mm scan box on the form",
  aspect: 140 / 60,
  minKB: 30,
  maxKB: 49,
  rules: [
    "Sign with a black ink pen on white paper",
    "Running handwriting (cursive, joined letters), NOT block, capital or disjointed letters",
    "Scan the signed paper at a minimum of 100 DPI",
    "Rejected: non-white background, non-black ink, an unclear or partly visible signature, or a thumb impression instead of a signature",
    "Must match the signature you give at the exams, document verification, medical examination and appointment",
  ],
};

const RRB_NOTES = ["SC/ST candidates asking for a free train travel pass also upload their SC/ST certificate as a PDF smaller than 400 KB."];

// Group D (Level 1, CEN 09/2025): the live-photo wording differs from NTPC (no white-background or 50%-head rule; it
// asks for non-white, preferably dark clothes), so it has its own list. The signature specification is identical.
const RRB_GROUP_D_LIVE_RULES = [
  "No pre-existing photograph is uploaded: the form captures a live photo with your webcam or your phone's front camera",
  "Wear non-white clothes, preferably dark, so you stand out from the background",
  "Keep the camera at eye level, sit or stand directly in front of it and look straight ahead with a neutral expression",
  "Your whole face must be clearly visible and centred in the frame the form shows, neither too close nor too far",
  "No cap, mask or glasses/spectacles",
  "Never photograph a printed or on-screen photo: such applications are rejected",
  "You can preview and retake the photo until the application is submitted",
];

const RRB_SETS: RequirementSet[] = [
  {
    id: "rrb-group-d-cen-09-2025",
    name: "Group D (Level 1): Track Maintainer, Pointsman and Assistant posts",
    signature: RRB_SIGNATURE,
    livePhotoCapture: { rules: RRB_GROUP_D_LIVE_RULES },
    notes: [
      ...RRB_NOTES,
      "Your appearance at every stage of the recruitment must match the live photo.",
      "Bring a colour passport photo no more than two months old to the CBT, PET, document verification and medical examination.",
    ],
    source: {
      title: "Centralised Employment Notice No. 09/2025: Level 1 posts (Group D)",
      url: "https://www.rrbcdg.gov.in/uploads/2025/09-LVL1/092025-CEN.pdf",
      publisher: "Railway Recruitment Boards (RRBs), Ministry of Railways",
      section: "Para 16.4 (live photo), 16.5.1 (signature) and 20.0 (g)",
      lastVerified: "2026-11-17",
    },
  },
  {
    id: "rrb-ntpc-graduate-cen-06-2026",
    name: "NTPC Graduate Level (CEN 06/2026)",
    signature: RRB_SIGNATURE,
    livePhotoCapture: { rules: RRB_LIVE_RULES },
    notes: RRB_NOTES,
    source: {
      title: "Centralised Employment Notice No. 06/2026: Non Technical Popular Categories (Graduate)",
      url: "https://rrb.indianrailways.gov.in/-/image/1791375679144CEN_06_2026_NTPC_G.pdf/examsDocuments",
      publisher: "Railway Recruitment Boards (RRBs), Ministry of Railways",
      section: "Para 14.4 (live photo) and 14.5 (scanned documents)",
      lastVerified: "2026-10-18",
    },
  },
  {
    id: "rrb-ntpc-undergraduate-cen-07-2026",
    name: "NTPC Under Graduate Level (CEN 07/2026)",
    signature: RRB_SIGNATURE,
    livePhotoCapture: { rules: RRB_LIVE_RULES },
    notes: RRB_NOTES,
    source: {
      title: "Centralised Employment Notice No. 07/2026: Non Technical Popular Categories (Under Graduate)",
      url: "https://rrb.indianrailways.gov.in/-/image/1791999622770Final_CEN_07-2026_14.10.2026_English.pdf/examsDocuments",
      publisher: "Railway Recruitment Boards (RRBs), Ministry of Railways",
      section: "Para 14.4 (live photo) and 14.5 (scanned documents)",
      lastVerified: "2026-10-18",
    },
  },
  {
    // Same live photo and signature wording as NTPC, except the scan box is 50 mm wide (NTPC: 35 mm).
    id: "rrb-station-master-cen-08-2026",
    name: "Station Master (CEN 08/2026)",
    signature: { ...RRB_SIGNATURE, physical: "fits the 50 mm × 20 mm scan box on the form" },
    livePhotoCapture: { rules: RRB_LIVE_RULES },
    notes: [
      ...RRB_NOTES,
      "If the live photo doesn't match your photo ID, the form asks you to upload Annexure VIII signed by a Gazetted Officer.",
    ],
    source: {
      title: "Centralised Employment Notice No. 08/2026: Station Master",
      url: "https://rrb.indianrailways.gov.in/-/image/1793016771817CEN_08_2026_StationMaster.pdf/examsDocuments",
      publisher: "Railway Recruitment Boards (RRBs), Ministry of Railways",
      section: "Para 16.5 (live photo) and 16.6 (scanned documents)",
      lastVerified: "2026-11-04",
    },
  },
];

// ---------------------------------------------------------------- RRC Central Railway
// Act Apprentices are engaged by the Railway Recruitment Cell, not the RRBs. The notice gives a print size and
// 100 DPI but no pixel size, so none is stored.

const RRC_SETS: RequirementSet[] = [
  {
    id: "rrc-cr-act-apprentice-2026",
    name: "Act Apprentices, Central Railway (RRC/CR/AA/2026, 2,861 slots)",
    photo: {
      kind: "photo",
      format: "JPG/JPEG",
      physical: "3.5 cm × 3.5 cm",
      aspect: 1,
      dpi: 100,
      minKB: 20,
      maxKB: 70,
      rules: [
        "Colour photograph taken not more than three months before the date of application",
        "Clear front view, without cap or sunglasses",
        "Applications can be rejected for an old or unclear photo, or one that differs significantly from how you look",
        "Keep two more copies of the same photo for document verification",
      ],
    },
    signature: {
      kind: "signature",
      format: "JPG/JPEG",
      physical: "3.5 cm × 3.5 cm",
      aspect: 1,
      dpi: 100,
      minKB: 20,
      maxKB: 30,
      rules: ["Upload your signature at 3.5 cm × 3.5 cm, 100 DPI"],
    },
    notes: [
      "Also uploaded: 10th mark sheet, date of birth proof, ITI consolidated mark sheet or provisional NTC, NCVT/SCVT trade certificate, and caste, PwBD or ex-serviceman certificates where they apply. The notice sets no format or size for these.",
      "Applications are made only on rrccr.com.",
    ],
    source: {
      title: "Notification No. RRC/CR/AA/2026: Engagement of Act Apprentices over Central Railway",
      url: "https://www.rrccr.com/rrwc/Files/7131ab94-6fc8-45c1-a2ed-f9191914dcbd.pdf",
      publisher: "Railway Recruitment Cell, Central Railway (RRC/CR)",
      section: "Paras 14–16",
      lastVerified: "2026-11-04",
    },
  },
];

// ---------------------------------------------------------------- Indian Bank
// The apprentice advertisement's Annexure II uses the same photo, signature, thumb and declaration wording as IBPS.

const INDIAN_BANK_SETS: RequirementSet[] = [
  {
    id: "indian-bank-apprentice-2026-27",
    name: "Engagement of Apprentices FY 2026-27 (1,500 seats)",
    photo: bankingPhoto(),
    signature: bankingSignature(),
    thumb: IBPS_THUMB,
    declaration: IBPS_DECLARATION,
    notes: [
      BANKING_LIVE_NOTE,
      "Register and complete your profile on the NATS 2.0 portal (nats.education.gov.in) before applying.",
      "A signature on the call letter or attendance sheet that doesn't match the uploaded one means disqualification.",
    ],
    source: {
      title: "Advertisement: Engagement of Apprentices for FY 2026-27",
      url: "https://indianbank.bank.in/documents/20117/34414/FINAL%20UPDATED%20ADVERTISEMENT%20FOR%20ENGAGEMENT%20OF%20APPRENTICES%20FOR%20FY%202026-27%20-%2004.11.20262026_11_04_04_14_20.pdf/451450a2-0501-51ba-e37c-db63b9c27425",
      publisher: "Indian Bank",
      section: "Annexure II: Guidelines for Scanning and Upload of Documents",
      lastVerified: "2026-11-04",
    },
  },
];

// ---------------------------------------------------------------- RBI (Reserve Bank of India Services Board)
// Advt. RBISB/DA/03/2026-27, Officers in Grade 'A' (DR) (General) in CSG Cadre, PY 2026: Appendix-I (D), "Guidelines for
// scanning & uploading the photograph and signature". Same sizes and preferred pixels as IBPS; a live photo is also
// captured; the declaration text is IBPS's word for word; without a left thumb, the right thumb may be used.

const RBI_SETS: RequirementSet[] = [
  {
    id: "rbi-grade-a-csg-py2026",
    name: "Officers in Grade 'A' (DR) (General), CSG Cadre, Panel Year 2026 (40 posts)",
    photo: bankingPhoto(),
    signature: bankingSignature(),
    thumb: SBI_THUMB,
    declaration: IBPS_DECLARATION,
    notes: [
      BANKING_LIVE_NOTE,
      "Signature and declaration in CAPITAL LETTERS are not accepted; the declaration must be in your own handwriting, in English.",
      "Apply online on rbi.org.in from 4 to 24 December 2026. The online exam is on 18 January 2027.",
    ],
    source: {
      title: "Advt. RBISB/DA/03/2026-27, Appendix-I: Instructions for online application",
      url: "https://rbidocs.rbi.org.in/rdocs/content/pdfs/DARODR04122026_AP1.pdf",
      publisher: "Reserve Bank of India Services Board",
      section: "Appendix-I, (D) Guidelines for scanning and uploading the photograph and signature",
      lastVerified: "2026-12-05",
    },
  },
];

// ---------------------------------------------------------------- NABARD
// Advertisement No. 06/Grade A/2026-27, Assistant Manager in Grade 'A' (RDBS / Rajbhasha / Protocol & Security Service),
// 158 posts, online on nabard.org from 23 Dec 2026 to 11 Jan 2027 (page 1). Upload guidelines, pages 28 and 30–32: the
// IBPS sizes — photo 200 × 230 px preferred, 20–50 KB; signature 140 × 60 px preferred, 10–20 KB; left thumb 240 × 240
// px at 200 DPI, 20–50 KB (right thumb if no left); hand-written declaration 800 × 400 px at 200 DPI, 50–100 KB, IBPS
// wording — plus a live photograph captured by webcam or phone (page 31), which the 2025 advertisement didn't have.

const NABARD_SETS: RequirementSet[] = [
  {
    id: "nabard-grade-a-2026-27",
    name: "Assistant Manager in Grade 'A' (RDBS, Rajbhasha, Protocol & Security), Advt. 06/2026-27 (158 posts)",
    photo: bankingPhoto(),
    signature: bankingSignature(),
    thumb: SBI_THUMB,
    declaration: bankingDeclaration([
      "Text: “I ______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.”",
      "Visually impaired candidates who cannot write may have the text typed and put their left thumb impression below it",
    ]),
    livePhotoCapture: {
      rules: [
        "Besides the uploaded photo, a live photo is captured with your webcam, or with your phone by scanning the QR code shown",
        "Use a light, preferably white background and good light; look straight at the camera",
        "No cap, coloured glasses or sunglasses, mask or shadow on the face; the photo must not be blurred",
      ],
    },
    notes: [
      "Apply only online through the link on nabard.org from 23 December 2026 to 11 January 2027; one application per candidate, for one post (RDBS, Rajbhasha or Protocol & Security).",
      "Signature and declaration in CAPITAL LETTERS are not accepted; a declaration written by someone else or not in English makes the application invalid.",
      "Your exam-day signature on the call letter and attendance sheet must match the uploaded one.",
    ],
    source: {
      title: "Advertisement No. 06/Grade A/2026-27: Assistant Manager in Grade 'A' (RDBS / Rajbhasha / Protocol & Security Service)",
      url: "https://www.nabard.org/auth/writereaddata/CareerNotices/2144954755Final%20Advertisement%20Grade%20A%20-%202026.pdf",
      publisher: "National Bank for Agriculture and Rural Development (NABARD)",
      section: "Page 1 (dates), page 28 (declaration) and pages 30–32 (scanning, upload and live photo)",
      lastVerified: "2026-12-23",
    },
  },
];

// ---------------------------------------------------------------- Driving licence (Parivahan Sarathi)
// Sarathi's own "Photo and Signature Scan & Upload Process" PDF. Some states take the photo from Aadhaar e-KYC instead.

const SARATHI_SETS: RequirementSet[] = [
  {
    id: "sarathi-dl-ll",
    name: "Driving licence and learner's licence applications (Sarathi)",
    photo: {
      kind: "photo",
      format: "JPG",
      widthPx: 420,
      heightPx: 525,
      pixelBasis: "preferred",
      physical: "35 mm × 45 mm",
      aspect: 420 / 525,
      minKB: 10,
      maxKB: 20,
      rules: [
        "Recent (within 6 months) passport-size colour picture",
        "Light-coloured, preferably white, background",
        "Caps, hats and dark glasses are not acceptable; religious headwear is allowed but must not cover the face",
        "Minimum 420 × 525 pixels; 420 × 525 is the preferred size",
      ],
    },
    signature: {
      kind: "signature",
      format: "JPG",
      widthPx: 256,
      heightPx: 64,
      pixelBasis: "preferred",
      aspect: 256 / 64,
      minKB: 10,
      maxKB: 20,
      rules: ["Sign on white paper with a black pen"],
    },
    notes: [
      "Services vary by state: some states fetch your photo from Aadhaar e-KYC, so check what your state's upload screen asks for.",
      "Scan or photograph at 300 DPI or more, in true colour.",
    ],
    source: {
      title: "Photo and Signature Scan & Upload Process",
      url: "https://sarathi.parivahan.gov.in/sarathiservice/pdf/PhotoSign.pdf",
      publisher: "Ministry of Road Transport & Highways (Parivahan Sarathi)",
      section: "Page 2: Photograph and Signature",
      lastVerified: "2026-11-13",
    },
  },
];

// ---------------------------------------------------------------- Voter ID (Election Commission of India)
// Form 6 (new voter) and Form 8 (correction) on voters.eci.gov.in. ECI gives a print size and a 2 MB limit, no pixels.

const ECI_SETS: RequirementSet[] = [
  {
    id: "eci-form-6",
    name: "Voter ID: Form 6 (new voter) and Form 8 (photo change)",
    photo: {
      kind: "photo",
      format: "JPG/JPEG",
      physical: "4.5 cm × 3.5 cm",
      aspect: 35 / 45,
      maxKB: 2000,
      rules: [
        "Recent, good-quality, unsigned passport-size colour photograph",
        "White background, showing a front view of the full face",
        "Eyes open and both edges of the face clearly visible",
      ],
    },
    notes: ["Form 6 asks for no signature upload.", "Apply on voters.eci.gov.in or the Voter Helpline app."],
    source: {
      title: "Guidelines for filling Form 6",
      url: "https://voters.eci.gov.in/guidelines/Form-6_en.pdf",
      publisher: "Election Commission of India",
      section: "Item (d) Photograph; the portal's upload field adds the 2 MB JPG limit",
      lastVerified: "2026-11-13",
    },
  },
];

// ---------------------------------------------------------------- KEA (Karnataka)
// Group-C FDA/SDA 2026. The notices are Kannada scans; the upload rule is the English text inside para 25 (FDA)
// and para 23 (SDA), identical in both. No pixel size is given.

const KEA_SETS: RequirementSet[] = [
  {
    id: "kea-fda-sda-2026",
    name: "Group-C FDA, SDA and equivalent posts 2026 (5,431 posts)",
    photo: {
      kind: "photo",
      format: "JPEG",
      minKB: 50,
      maxKB: 200,
      rules: ["Recent passport-size photograph", "White background"],
    },
    signature: {
      kind: "signature",
      format: "JPEG",
      minKB: 50,
      maxKB: 70,
      rules: ["Sign on white paper with a black sketch or marker pen, then scan it"],
    },
    notes: [
      "Applications without the photograph and signature are rejected.",
      "Covers the Residual Parent Cadre (FDA and SDA) and Kalyana Karnataka notices; apply on cetonline.karnataka.gov.in/kea.",
    ],
    source: {
      title: "Notification: First Division Assistant and equivalent posts (RPC), 2026 (Kannada)",
      url: "https://cetonline.karnataka.gov.in/keawebentry456/gpcfdasdarpc2026/RPC_FDAkannada.pdf",
      publisher: "Karnataka Examinations Authority (KEA)",
      section: "Para 25 (para 23 of the SDA notice)",
      lastVerified: "2026-11-04",
    },
  },
];

// ---------------------------------------------------------------- AFCAT (Indian Air Force)
// AFCAT 01/2027 notification: section "Instructions regarding scanning of Photograph, Signature & Thumb
// Impression", para 7.6 and the upload table (item 10). KB ranges and file names only; no pixel size.

const AFCAT_SETS: RequirementSet[] = [
  {
    id: "afcat-01-2027",
    name: "AFCAT 01/2027: Flying, Ground Duty (Technical and Non-Technical), NCC Special Entry and GATE score entry",
    photo: {
      kind: "photo",
      format: "JPG/JPEG",
      minKB: 100,
      maxKB: 200,
      fileName: "Passport Photograph.jpg",
      rules: [
        "Recent passport-size colour photograph with a light background",
        "Look straight at the camera with a relaxed face",
        "Front portrait without headgear, except for Sikhs; not attested",
        "Name the file Passport Photograph.jpg",
      ],
    },
    signature: {
      kind: "signature",
      format: "JPG/JPEG",
      minKB: 80,
      maxKB: 150,
      fileName: "Signature.jpg",
      rules: ["Sign on white paper with a black ink pen", "Scan the signature area only, not the whole page", "Name the file Signature.jpg"],
    },
    thumb: {
      kind: "thumb",
      label: "Thumb impression",
      format: "JPG/JPEG",
      minKB: 50,
      maxKB: 100,
      fileName: "Thumb Impression.jpg",
      rules: [
        "Men upload the left thumb, women the right thumb",
        "Press the thumb on an ink stamp pad, then on plain blank paper",
        "Name the file Thumb Impression.jpg",
      ],
    },
    livePhotoCapture: { rules: ["The form also captures a live image of you through your device camera"] },
    notes: ["Apply on afcat.edcil.co.in from 12 November (11 am) to 18 December 2026 (extended from 11 December). The online exam is on 31 January 2027."],
    source: {
      title: "Notification for AFCAT 01/2027",
      url: "https://afcat.edcil.co.in/assets/images/news/Notification%20for%20AFCAT%2001%20of%202027%20Final.pdf",
      publisher: "Indian Air Force",
      section: "Instructions for scanning the photograph, signature and thumb impression; para 7.6; upload table, item 10",
      lastVerified: "2026-11-14",
    },
  },
];

// ---------------------------------------------------------------- UP Police (UPPRPB)
// Constable notice PRPB-B-07 (Hindi scan): para 5.7 (live photograph) and para 5.8 (signature, page 24).
// The signature may be 50 mm × 20 mm or 140 × 60 px, so 140 × 60 is treated as preferred: a 140 × 60
// JPEG can't reach the 30 KB minimum, and the tool then offers a larger image with the same shape.

// Constable 2026 (PRPB-B (Constable cadre)-18/2026, 10 Dec 2026, 2,954 posts) and Sub Inspector 2026 (PRPB-B (SI
// cadre)-25/2026, 4 Dec 2026, 1,668 posts): paras 5.7 and 5.8 are word for word the same in both Hindi scans.
// SI (Confidential), ASI (Clerk) and ASI (Accounts) 2026 (PRPB-B (Li.Sa.)-01/2026, 17 Dec 2026, 151 posts): the same
// live photo and signature rules as paras 7.7 and 7.8, pages 19–20; applications 18 Dec 2026 – 17 Jan 2027 (para 2).

const UP_POLICE_SIGNATURE: ImageSpec = {
  kind: "signature",
  format: "JPG/JPEG",
  widthPx: 140,
  heightPx: 60,
  pixelBasis: "preferred",
  physical: "50 mm × 20 mm",
  aspect: 140 / 60,
  minKB: 30,
  maxKB: 50,
  rules: [
    "Sign with a black ink pen on white paper, inside a 50 mm × 20 mm box",
    "Running letters (joined handwriting), not block letters",
    "Only your own signature, nobody else's",
  ],
};

const UP_POLICE_LIVE = {
  rules: [
    "The form takes a real-time photo with a webcam or another camera; no photo file is uploaded",
    "No cap: a photo with a cap is not accepted",
    "Nothing may cover your face: no mask, hair, cloth, shadow or jewellery",
    "If you wear glasses, make sure no reflection or light falls on them and your eyes are clearly visible",
    "The photo must not be blurred or have strong glare",
    "Don't wear any uniform: an application with a uniform in the photo is not accepted",
  ],
};

const UP_POLICE_NOTES = [
  "If your live photo doesn't match your Aadhaar photo, you must fill in a declaration in the online form; without Aadhaar, a self-declaration is required.",
  "Register first on the board's One Time Registration (OTR); it is compulsory before applying.",
  "Don't wear any uniform at any stage of the recruitment, including the written exam.",
];

const UP_POLICE_SETS: RequirementSet[] = [
  {
    id: "up-police-constable-2026",
    name: "Constable 2026: Civil Police (men and women) and Special Security Force (men), 2,954 posts",
    signature: UP_POLICE_SIGNATURE,
    livePhotoCapture: UP_POLICE_LIVE,
    notes: [...UP_POLICE_NOTES, "Apply online and pay the fee from 11 December 2026 to 10 January 2027."],
    source: {
      title: "UPPRPB notice PRPB-B (Constable cadre)-18/2026: Constable Civil Police and equivalent posts, direct recruitment 2026",
      url: "https://uppbpb.gov.in/FilesUploaded/Notice/Notice_Constable_2026eb1b9005-fc79-4111-bc25-4b935dc60727.pdf",
      publisher: "Uttar Pradesh Police Recruitment and Promotion Board (UPPRPB)",
      section: "Para 2 (dates), 5.7 (photograph) and 5.8 (signature), pages 2, 22–23, in Hindi",
      lastVerified: "2026-12-11",
    },
  },
  {
    id: "up-police-si-2026",
    name: "Sub Inspector 2026: SI Civil Police, Platoon Commander PAC / SI Armed Police and SSF, 1,668 posts",
    signature: UP_POLICE_SIGNATURE,
    livePhotoCapture: UP_POLICE_LIVE,
    notes: [...UP_POLICE_NOTES, "Apply online and pay the fee from 5 December 2026 to 4 January 2027."],
    source: {
      title: "UPPRPB notice PRPB-B (SI cadre)-25/2026: Sub Inspector Civil Police and equivalent posts, direct recruitment 2026",
      url: "https://uppbpb.gov.in/FilesUploaded/Notice/1-%20Application%20Form%20Vigyapti%20Dated-04.12.20261e36f29e-6d40-44e1-afef-f0d3ddc6d69f.pdf",
      publisher: "Uttar Pradesh Police Recruitment and Promotion Board (UPPRPB)",
      section: "Para 2 (dates), 5.7 (photograph) and 5.8 (signature), pages 2, 23–24, in Hindi",
      lastVerified: "2026-12-11",
    },
  },
  {
    id: "up-police-si-confidential-asi-2026",
    name: "SI (Confidential), ASI (Clerk) and ASI (Accounts) 2026: 151 posts",
    signature: UP_POLICE_SIGNATURE,
    livePhotoCapture: UP_POLICE_LIVE,
    notes: [...UP_POLICE_NOTES, "Apply online and pay the fee from 18 December 2026 to 17 January 2027."],
    source: {
      title: "UPPRPB notice PRPB-B (Li.Sa.)-01/2026: SI (Confidential), ASI (Clerk) and ASI (Accounts), direct recruitment 2026",
      url: "https://uppbpb.gov.in/FilesUploaded/Notice/vig_17122026468041f3-100b-42af-b723-4af0beba2241.pdf",
      publisher: "Uttar Pradesh Police Recruitment and Promotion Board (UPPRPB)",
      section: "Para 2 (dates), 7.7 (photograph) and 7.8 (signature), pages 2, 19–20, in Hindi",
      lastVerified: "2026-12-20",
    },
  },
];

// ---------------------------------------------------------------- UKSSSC (Uttarakhand)
// Advt. 84/2026 (uniformed constable, 1,694 posts) para 18(v) and Advt. 85/2026 (uniformed sub inspector, 200 posts)
// para 19(v), both Hindi scans with identical wording: the photo is captured live with face detection; the signature
// and the left thumb impression are uploaded as JPG/JPEG of 150 (w) × 100 (h) px. No KB limit is stated.

const UKSSSC_SIGNATURE: ImageSpec = {
  kind: "signature",
  format: "JPG/JPEG",
  widthPx: 150,
  heightPx: 100,
  pixelBasis: "stated",
  aspect: 150 / 100,
  rules: ["Upload as JPG/JPEG, 150 px wide × 100 px high"],
};

const UKSSSC_THUMB: ImageSpec = {
  kind: "thumb",
  format: "JPG/JPEG",
  widthPx: 150,
  heightPx: 100,
  pixelBasis: "stated",
  aspect: 150 / 100,
  rules: ["A clear impression of your left thumb, for biometric verification", "Upload as JPG/JPEG, 150 px wide × 100 px high"],
};

const UKSSSC_LIVE_RULES = [
  "The photo is taken live with your camera (live photo capture); no photo file is uploaded",
  "Your face must be clearly visible to the camera: the system confirms it by face detection",
  "Take it in clear, sufficient light, with your face placed properly inside the frame shown",
];

const UKSSSC_NOTES = [
  "Register with your Aadhaar number; one Aadhaar can be used only once. Use your own mobile number and email ID.",
  "To verify your name and date of birth, upload your High School certificate and a copy of both sides of your Aadhaar card.",
  "Also upload the certificates for any reservation category or sub-category you claim, and your hill area (parvatiya kshetra) certificate.",
];

const UKSSSC_SETS: RequirementSet[] = [
  {
    id: "uksssc-constable-84-2026",
    name: "Uniformed Constable (Group C), Advt. 84/UKSSSC/2026: police, PAC/IRB, fireman, forest guard, jail warder and others (1,694 posts)",
    signature: UKSSSC_SIGNATURE,
    thumb: UKSSSC_THUMB,
    livePhotoCapture: { rules: UKSSSC_LIVE_RULES },
    notes: [...UKSSSC_NOTES, "Apply online on sssc.uk.gov.in from 25 November to 25 December 2026; corrections from 28 to 30 December 2026."],
    source: {
      title: "UKSSSC Advertisement No. 84/2026: Uniformed Constable (Group C)",
      url: "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/20261117947374675.pdf",
      publisher: "Uttarakhand Subordinate Service Selection Commission (UKSSSC)",
      section: "Para 18(v), page 24, in Hindi",
      lastVerified: "2026-11-26",
    },
  },
  {
    id: "uksssc-sub-inspector-85-2026",
    name: "Uniformed Sub Inspector (Group C), Advt. 85/UKSSSC/2026: SI civil police and intelligence, Platoon Commander and others (200 posts)",
    signature: UKSSSC_SIGNATURE,
    thumb: UKSSSC_THUMB,
    livePhotoCapture: { rules: UKSSSC_LIVE_RULES },
    notes: [...UKSSSC_NOTES, "Apply online on sssc.uk.gov.in from 1 December to 31 December 2026; corrections from 4 to 6 January 2027."],
    source: {
      title: "UKSSSC Advertisement No. 85/2026: Uniformed Sub Inspector (Group C)",
      url: "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/202611251036354999.pdf",
      publisher: "Uttarakhand Subordinate Service Selection Commission (UKSSSC)",
      section: "Para 19(v), page 12, in Hindi",
      lastVerified: "2026-11-26",
    },
  },
];

// ---------------------------------------------------------------- Gujarat Police (GPRB, applications on OJAS)
// GPRB's detailed advertisement for the 2025 Lokrakshak/PSI recruitment (page 1, in Gujarati) asks for a recent colour
// passport-size photo and a signature, each a JPG of at most 15 KB. The print sizes, 5 cm × 3.6 cm (photo) and
// 2.5 cm × 7.5 cm (signature), are printed on the OJAS upload screen (OJAS "How to Apply" guide, page 16). Pixel sizes
// are derived by the tool at 150 DPI, which keeps both files clear within 15 KB. The 2026-27 recruitment (newspaper
// advertisement dated 19 Nov 2026) takes applications on OJAS from 26 Nov to 16 Dec 2026; its detailed instructions
// are due on OJAS on 26 Nov 2026.

const GUJARAT_POLICE_SETS: RequirementSet[] = [
  {
    id: "gprb-lokrakshak-technical-2026-27",
    name: "Gujarat Police 2026-27 (13,152 posts): Lokrakshak, Technical Cadre and PSI Cadre, GPRB/202627/1–4",
    photo: {
      kind: "photo",
      format: "JPG",
      physical: "5 cm (height) × 3.6 cm (width)",
      widthPx: 213,
      heightPx: 295,
      pixelBasis: "derived",
      aspect: 213 / 295,
      dpi: 150,
      maxKB: 15,
      rules: ["Recent colour passport-size photograph", "Quality good enough for you to be identified"],
    },
    signature: {
      kind: "signature",
      format: "JPG",
      physical: "2.5 cm (height) × 7.5 cm (width)",
      widthPx: 443,
      heightPx: 148,
      pixelBasis: "derived",
      aspect: 443 / 148,
      dpi: 150,
      maxKB: 15,
      rules: ["Clearly legible", "Sign on white paper with a dark pen, then scan or photograph it"],
    },
    notes: [
      "13,152 posts in four advertisements: 12,752 Lokrakshak (unarmed, armed and SRPF constables and jail sepoys), 133 Head Constable Driver Mechanic, 26 Motor Transport Supervisor and 241 PSI cadre (225 unarmed PSI and 16 Jailor Group-2, women).",
      "Apply online only, on ojas.gujarat.gov.in, from 26 November 2026 (2 pm) to 16 December 2026 (11:59 pm); each cadre needs a separate application.",
      "If you applied with an OJAS One Time Registration (OTR) number, your photo and signature are already on file; upload again only to change them.",
      "Confirm the application after uploading and keep a printout; the board asks for it later.",
    ],
    source: {
      title: "GPRB detailed advertisement GPRB/202627/1: Lokrakshak Cadre (the PSI advertisement GPRB/202627/4 has the same rules)",
      url: "https://ojas.gujarat.gov.in/ojas1/AdvtDetailFiles/GPRB_202627_1.pdf",
      publisher: "Gujarat Police Recruitment Board (GPRB)",
      section: "Page 1 (dates; 15 KB JPG photo and signature, in Gujarati) and page 2 (posts); cm sizes from the OJAS upload screen (How to Apply guide, page 16)",
      lastVerified: "2026-12-12",
    },
  },
];

// ---------------------------------------------------------------- India Post GDS
// GDS Online Engagement instructions (Annexure II, para 5). Pixel sizes are "recommended", so they are
// treated as preferred: a clean 300 × 120 signature can't reach 20 KB, and the tool offers a larger copy.

const GDS_SETS: RequirementSet[] = [
  {
    id: "india-post-gds",
    name: "Gramin Dak Sevak online engagement: Branch Postmaster, Assistant Branch Postmaster and Dak Sevak",
    photo: {
      kind: "photo",
      format: "JPG/JPEG",
      widthPx: 320,
      heightPx: 400,
      pixelBasis: "preferred",
      aspect: 4 / 5,
      dpi: 150,
      minKB: 30,
      maxKB: 100,
      rules: [
        "Recent photograph on a plain white or light-coloured background",
        "Face fills 70–80% of the image, centred, with no shadows or red-eye",
        "Clear, well-lit and in focus; don't upload a scanned photo or a selfie",
        "72 to 150 DPI",
      ],
    },
    signature: {
      kind: "signature",
      format: "JPG/JPEG",
      widthPx: 300,
      heightPx: 120,
      pixelBasis: "preferred",
      aspect: 5 / 2,
      dpi: 150,
      minKB: 20,
      maxKB: 100,
      rules: [
        "Sign on white paper with a black or blue pen and scan it",
        "The signature fills 70–80% of the image, completely inside the frame",
        "Plain white background, no shadows, borders or extra marks",
        "Not typed or digital text; clear, not shaky or pixelated",
        "72 to 150 DPI",
      ],
    },
    notes: [
      "Blurred photographs and blurred or miniature signatures lead to rejection.",
      "Register once (One-Time Registration) on indiapost.gov.in/gdsonlineengagement with your own mobile number and email, then apply.",
      "Check the preview after uploading: the photo and signature can't be replaced after final submission.",
    ],
    source: {
      title: "GDS Online Engagement: instructions for applicants (Annexure II)",
      url: "https://indiapost.gov.in/gdsonlineengagement/pdf/Annexure-II.pdf",
      publisher: "Department of Posts (India Post), Government of India",
      section: "Para 5: Uploading of photographs and signature",
      lastVerified: "2026-11-15",
    },
  },
];

// ---------------------------------------------------------------- MHT CET (Maharashtra State CET Cell)
// Information Brochure, "Photo Specifications": a photograph only (no signature upload is listed), 2 × 2 inch,
// 100 KB to 5 MB. No pixel size or file format is stated, so neither is set here.

const MHT_CET_SETS: RequirementSet[] = [
  {
    id: "mht-cet",
    name: "MHT CET (PCM and PCB groups)",
    photo: {
      kind: "photo",
      physical: "2 inch × 2 inch (50 mm × 50 mm)",
      aspect: 1,
      minKB: 100,
      maxKB: 5120,
      faceCoverage: 80,
      rules: [
        "Recent colour photograph; the face covers 80% of the photo",
        "Full face, front view, eyes open, neutral expression, head centred",
        "Full head visible, from the top of the hair to the bottom of the chin, with both edges of the face",
        "Plain light-coloured or white background, evenly lit, with no shadows on the face or background",
        "No head covering except for religious reasons, with the face from chin to forehead fully visible",
        "No tinted or dark glasses; tilt your head slightly to avoid glare on clear glasses",
        "Upload a high-resolution, clear picture",
      ],
    },
    notes: [
      "The brochure asks only for a photograph; it lists no signature upload.",
      "Registration uses Aadhaar authentication and APAAR ID verification through DigiLocker, so keep your Aadhaar details (including the photo) up to date.",
    ],
    source: {
      title: "MHT-CET Information Brochure (State CET Cell, Maharashtra)",
      url: "https://cetcell.mahacet.org/wp-content/uploads/2023/12/MHT-CET-2026-Information-Brochure-Updated-on-11.04.2026.pdf",
      publisher: "State Common Entrance Test Cell, Government of Maharashtra",
      section: "Photo Specifications (brochure pages 8–9)",
      lastVerified: "2026-11-16",
    },
  },
];

// ---------------------------------------------------------------- KCET (KEA UGCET)
// KEA's UGCET simple guide ("Saral Diksuchi", Kannada, one page), section "What documents do you need to apply?":
// photo and signature as JPG, each under 50 KB. The Information Bulletin gives no upload sizes, and no pixel size or
// thumb-impression upload is stated, so none is set here.

const KCET_SETS: RequirementSet[] = [
  {
    id: "kcet-ugcet",
    name: "KCET (UGCET): engineering, agriculture, pharmacy, nursing and other professional courses",
    photo: { kind: "photo", format: "JPG", maxKB: 50, rules: ["The student's photograph, in JPG format"] },
    signature: { kind: "signature", format: "JPG", maxKB: 50, rules: ["The student's own signature, in JPG format"] },
    notes: [
      "Also keep ready: the SSLC / 10th marks card, the Aadhaar card and certificates, and the student's own mobile number (with WhatsApp) and email ID.",
      "The name must be written the same way on the SSLC marks card, the Aadhaar card and the RD certificates; correct any mismatch, following the SSLC marks card, before applying.",
    ],
    source: {
      title: "UGCET simple guide (Saral Diksuchi), Karnataka Examinations Authority",
      url: "https://cetonline.karnataka.gov.in/keawebentry456/ugcet2026/ugcet_2026_inog_diksuchi_KAN_16012026kannada.pdf",
      publisher: "Karnataka Examinations Authority (KEA)",
      section: "Documents needed to apply (in Kannada)",
      lastVerified: "2026-11-17",
    },
  },
];

// ---------------------------------------------------------------- PAN card (Protean / NSDL)
// Protean's PAN instructions (Form 49A with DSC, same table on the correction page) list the scanning specification:
// 200 DPI, colour, JPEG; photo max 20 KB, "3.5X2.5 cms"; signature max 10 KB, "2X4.5 cms". Both are written height
// first (the PAN photo box is portrait), so the photo is 2.5 cm wide and the signature 4.5 cm wide. Pixels are our
// conversion at the stated 200 DPI. UTIITSL publishes no specification on its public pages, so it isn't listed.

const PAN_SETS: RequirementSet[] = [
  {
    id: "pan-protean",
    name: "PAN card: new PAN (Form 49A) and changes or correction, Protean (NSDL) online application",
    photo: {
      kind: "photo",
      format: "JPEG",
      physical: "2.5 cm (width) × 3.5 cm (height)",
      widthPx: 197,
      heightPx: 276,
      pixelBasis: "derived",
      aspect: 197 / 276,
      dpi: 200,
      maxKB: 20,
      rules: ["Scanned in colour at 200 DPI", "Recent colour photograph"],
    },
    signature: {
      kind: "signature",
      format: "JPEG",
      physical: "4.5 cm (width) × 2 cm (height)",
      widthPx: 354,
      heightPx: 157,
      pixelBasis: "derived",
      aspect: 354 / 157,
      dpi: 200,
      maxKB: 10,
      rules: ["Scanned in colour at 200 DPI"],
    },
    notes: [
      "Protean writes the sizes as 3.5 × 2.5 cm (photo) and 2 × 4.5 cm (signature); pixels are our conversion at the stated 200 DPI.",
      "Supporting documents (proof of identity, address and date of birth): black and white, 200 DPI, PDF/A or JPEG, up to 300 KB per page.",
    ],
    source: {
      title: "PAN application instructions (Form 49A, Protean)",
      url: "https://tin.tin.proteantech.in/pan/form49Adsc.html",
      publisher: "Protean eGov Technologies (formerly NSDL e-Gov), for the Income Tax Department",
      section: "Scanning specifications table: photograph, signature and supporting documents",
      lastVerified: "2026-11-18",
    },
  },
];

// ---------------------------------------------------------------- Indian visa
// The visa site's "Online Visa Photo Upload Process" (VSS_IMAGE.pdf), section 2(b): JPEG, 10–300 KB, height and
// width equal, at least 350 × 350 and at most 1000 × 1000 pixels. The tool makes the 350 × 350 minimum, which is inside
// that range. The e-Visa page (evisa/tvoa.html) asks for a recent front-facing photograph with a white background
// but publishes no pixel or KB limits on its public pages, so none are claimed for it.

const INDIA_VISA_SETS: RequirementSet[] = [
  {
    id: "india-visa-online",
    name: "Indian visa: online visa application (indianvisaonline.gov.in)",
    photo: {
      kind: "photo",
      format: "JPEG",
      widthPx: 350,
      heightPx: 350,
      pixelBasis: "minimum",
      aspect: 1,
      minKB: 10,
      maxKB: 300,
      rules: [
        "Height and width must be equal (a square photo)",
        "At least 350 × 350 pixels and at most 1000 × 1000 pixels",
        "Taken with a digital camera or webcam, or a scanned photograph",
      ],
    },
    notes: [
      "e-Visa (e-Tourist, e-Business, e-Medical and others): the e-Visa page asks for a recent, front-facing photograph with a white background, uploaded with the passport's photo page. Its public pages state no pixel or KB limits; check the upload screen of the form.",
    ],
    source: {
      title: "Online Visa Photo Upload Process (Government of India visa site)",
      url: "https://indianvisaonline.gov.in/visa/VSS_IMAGE.pdf",
      publisher: "Indian Visa Online, Government of India",
      section: "2(b) Photograph parameters for the online visa registration",
      lastVerified: "2026-11-20",
    },
  },
];

// ---------------------------------------------------------------- UPSSSC
// From 14 July 2026, One Time Registration (OTR) is compulsory for every UPSSSC exam; the photo and
// signature are uploaded once, in the OTR. The notice states file sizes and formats, but no pixel size.

const UPSSSC_SETS: RequirementSet[] = [
  {
    id: "upsssc-otr-2026",
    name: "One Time Registration (OTR), used for PET and every later UPSSSC exam",
    photo: {
      kind: "photo",
      format: "JPEG/JPG",
      minKB: 50,
      maxKB: 100,
      rules: ["Recent colour photograph, taken within the last 6 months"],
    },
    signature: {
      kind: "signature",
      format: "JPEG/JPG",
      minKB: 30,
      maxKB: 50,
      rules: [
        "Sign in Hindi or English",
        "Below the signature, write your name in Hindi in your own handwriting",
        "Signatures in English CAPITAL LETTERS are invalid",
      ],
    },
    notes: [
      "OTR details can't be changed after the registration number is issued, apart from what the commission allows in its 31 July 2026 notice.",
      "Mains applications reuse earlier uploads: for the Inter (12th) Level exam (advertisement 26-Exam/2026), the photo and signature uploaded for PET-2025 are shown automatically and can't be changed.",
    ],
    source: {
      title: "Notice No. 45/17/Vigyapan Anubhag (11)/2026/O.T.R./2026: start of One Time Registration (OTR)",
      url: "https://upsssc.gov.in/ViewPdf.aspx?YLZ1tKAtaiY6scDDR94IWt29SFu57FbUHrV3uMfCnjw=",
      publisher: "Uttar Pradesh Subordinate Services Selection Commission (UPSSSC)",
      section: "Points 8 and 9 (dated 14 July 2026, in Hindi)",
      lastVerified: "2026-10-18",
    },
  },
];

// ---------------------------------------------------------------- DSSSB
// DSSSB's 2026 advertisements describe the photo but give no file size or pixel size for the photo or
// signature (those are shown in the OARS portal). They do specify the scanned photo ID proof, kept in notes.

const DSSSB_PHOTO: ImageSpec = {
  kind: "photo",
  rules: [
    "Recent and clear colour photograph",
    "Plain white or off-white background",
    "Full face, front view, eyes open",
    "Bring the same photo printed on photo-quality paper whenever the Board asks for it",
  ],
};

const DSSSB_SIGNATURE: ImageSpec = {
  kind: "signature",
  rules: ["Blurred or illegible signatures lead to rejection of the online application"],
};

const DSSSB_NOTES = [
  "The advertisement doesn't state a file size or pixel size for the photo or signature; follow the limits the OARS upload screen shows.",
  "Registration also needs a scanned photo ID (PAN, voter ID, driving licence or passport) as JPG/JPEG, between 15 KB and 60 KB, at least 300 × 200 px for PAN or driving licence, 200 × 300 px for a voter card and 450 × 350 px for a passport. Not needed if you give your Aadhaar number.",
];

const DSSSB_SETS: RequirementSet[] = [
  {
    id: "dsssb-advt-06-2026",
    name: "Advertisement 06/2026: Junior Engineer (Electrical) and Multi Tasking Staff (1,260 posts)",
    photo: DSSSB_PHOTO,
    signature: DSSSB_SIGNATURE,
    notes: [...DSSSB_NOTES, "Apply on dsssbonline.nic.in from 12 November to 11 December 2026 (11:59 pm)."],
    source: {
      title: "Vacancy Notice / Advertisement No. 06/2026",
      url: "https://dsssb.delhi.gov.in/sites/default/files/DSSSB/circulars-orders/final_advt_06_2026_j_e_electrical_mts.pdf",
      publisher: "Delhi Subordinate Services Selection Board (DSSSB), Government of NCT of Delhi",
      section: "General instructions (viii) and Annexure II (points 3 and 13)",
      lastVerified: "2026-11-14",
    },
  },
  {
    id: "dsssb-advt-04-2026",
    name: "Advertisement 04/2026: Combined Examination 2026 (Senior PA, Junior Judicial Assistant, Process Server, Peon and others)",
    photo: DSSSB_PHOTO,
    signature: DSSSB_SIGNATURE,
    notes: DSSSB_NOTES,
    source: {
      title: "Vacancy Notice / Advertisement No. 04/2026",
      url: "https://dsssb.delhi.gov.in/sites/default/files/DSSSB/circulars-orders/final_adv_1.pdf",
      publisher: "Delhi Subordinate Services Selection Board (DSSSB), Government of NCT of Delhi",
      section: "How to apply (points 3 and 13) and general instructions (viii)",
      lastVerified: "2026-10-18",
    },
  },
  {
    id: "dsssb-advt-05-2026",
    name: "Advertisement 05/2026: Sweeper and Chowkidar",
    photo: DSSSB_PHOTO,
    signature: DSSSB_SIGNATURE,
    notes: DSSSB_NOTES,
    source: {
      title: "Vacancy Notice / Advertisement No. 05/2026",
      url: "https://dsssb.delhi.gov.in/sites/default/files/DSSSB/circulars-orders/final_advt_05_2026_1.pdf",
      publisher: "Delhi Subordinate Services Selection Board (DSSSB), Government of NCT of Delhi",
      section: "How to apply (points 3 and 13) and general instructions (viii)",
      lastVerified: "2026-10-18",
    },
  },
];

// ---------------------------------------------------------------- NEET (UG)

const NEET_SETS: RequirementSet[] = [
  {
    id: "neet-ug-2026",
    name: "NEET (UG) 2026",
    photo: {
      kind: "photo",
      format: "JPG/JPEG",
      minKB: 10,
      maxKB: 200,
      faceCoverage: 80,
      rules: [
        "Recent passport-size photograph, in colour or black & white",
        "Taken after 01 January 2026",
        "White background",
        "Face without mask, ears visible; about 80% of the image should be the face",
        "Spectacles only if worn regularly",
        "Polaroid and computer-generated photos are not acceptable",
      ],
    },
    signature: { kind: "signature", format: "JPG/JPEG", minKB: 10, maxKB: 100, rules: ["Upload a scanned signature, clearly legible"] },
    notes: [
      "The bulletin does not specify pixel dimensions for the photograph; it specifies the format and file size.",
      "A live photograph is also captured during the application and matched with your Aadhaar record.",
      "Use the same passport-size photo for the form and for the attendance sheet; keep 6–8 passport-size and 4–6 postcard-size (4\" × 6\") colour photos with a white background.",
    ],
    source: {
      title: "Information Bulletin NEET (UG)-2026",
      url: "https://neet.nta.nic.in/document/information-bulletin-english/",
      publisher: "National Testing Agency (NTA)",
      section: "Upload scanned images (photograph, signature) and live photograph instructions",
      lastVerified: "2026-10-07",
    },
  },
];

// ---------------------------------------------------------------- JEE (Main)
// The 2027 bulletin asks for both a live photograph and an uploaded scanned photograph, so the
// photo spec stays and the live capture is described in the notes (as for NEET).

const JEE_SETS: RequirementSet[] = [
  {
    id: "jee-main-2027",
    name: "JEE (Main) 2027, Sessions 1 and 2",
    photo: {
      kind: "photo",
      format: "JPG/JPEG",
      minKB: 10,
      maxKB: 200,
      faceCoverage: 80,
      rules: [
        "Recent scanned passport-size photograph, in colour",
        "White background",
        "80% of the photo is the face, including ears, without a mask",
        "Clearly legible",
      ],
    },
    signature: { kind: "signature", format: "JPG/JPEG", minKB: 10, maxKB: 100, rules: ["Clearly legible"] },
    notes: [
      "The bulletin gives no pixel size for the photograph or the signature, only the format and file size.",
      "A live photograph is also captured while you fill in the form, with your camera or webcam, or with a phone through the QR code if your device has no webcam: white background, proper lighting, 80% face visibility including ears, no mask.",
      "The Class 10 (or equivalent) certificate or marksheet is uploaded as a PDF of 50–300 KB; so are a disability/UDID certificate and, for foreign nationals, the non-Indian passport, where they apply.",
      "Carry 2 more passport-size photographs, the same as the uploaded one, to paste on the admit card and the attendance sheet at the exam.",
      "The same application number is used for Session 2; uploads can't be changed after the correction window closes.",
    ],
    source: {
      title: "Information Bulletin: Joint Entrance Examination (Main) – 2027",
      url: "https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/202610241890224107.pdf",
      publisher: "National Testing Agency (NTA)",
      section: "Instructions for filling in the online application form, Step 2 (bulletin page 8)",
      lastVerified: "2026-10-25",
    },
  },
];

// ---------------------------------------------------------------- CUET (UG)
// Pre-built from the CUET (UG) 2026 bulletin; the 2027 bulletin is expected around January 2027.
// CUET (PG) is left out until NTA itself publishes a bulletin we can read (the 2026 PG KB limits were
// only found on university mirrors).

const CUET_SETS: RequirementSet[] = [
  {
    id: "cuet-ug-2026",
    name: "CUET (UG)",
    photo: {
      kind: "photo",
      format: "JPG/JPEG",
      minKB: 10,
      maxKB: 200,
      faceCoverage: 80,
      rules: [
        "Recent scanned passport-size photograph, in colour",
        "White background",
        "80% of the photo is the face, including ears, without a mask",
        "Clearly legible",
      ],
    },
    signature: { kind: "signature", format: "JPG/JPEG", minKB: 10, maxKB: 50, rules: ["Clearly legible"] },
    notes: [
      "The bulletin gives no pixel size for the photograph or the signature, only the format and file size.",
      "A live photograph is also captured while you fill in the form, with your camera or webcam, or with a phone through the QR code: light-coloured background, proper lighting, 80% face visibility including ears, no mask.",
      "A disability/UDID certificate is uploaded as a PDF of 50–300 KB; an identity proof (if you don't verify through Aadhaar or DigiLocker) as a JPG/JPEG of 10–200 KB.",
    ],
    source: {
      title: "CUET (UG) Information Bulletin (NTA)",
      url: "https://cdnbbsr.s3waas.gov.in/s3d1a21da7bca4abff8b0b61b87597de73/uploads/2026/01/202601031633478370.pdf",
      publisher: "National Testing Agency (NTA)",
      section: "Upload scanned images of the photograph, signature and disability/UDID certificate (bulletin page 8)",
      lastVerified: "2026-11-14",
    },
  },
];

// ---------------------------------------------------------------- CTET
// Pre-built from the CTET September 2026 bulletin (CBSE); the next session's bulletin may come in late 2026.
// Sizes are given in cm and KB; no pixel size.

const CTET_SETS: RequirementSet[] = [
  {
    id: "ctet-sep-2026",
    name: "CTET (Paper I and Paper II)",
    photo: {
      kind: "photo",
      format: "JPG/JPEG",
      physical: "3.5 cm (width) × 4.5 cm (height)",
      aspect: 3.5 / 4.5,
      minKB: 10,
      maxKB: 100,
      rules: ["Latest scanned photograph", "Uploading the photo is mandatory"],
    },
    signature: {
      kind: "signature",
      format: "JPG/JPEG",
      physical: "3.5 cm (length) × 1.5 cm (height)",
      aspect: 3.5 / 1.5,
      minKB: 3,
      maxKB: 30,
      rules: ["Scanned signature", "Uploading the signature is mandatory"],
    },
    notes: [
      "The bulletin states the size in cm and KB, not in pixels.",
    ],
    source: {
      title: "CTET Information Bulletin (CBSE)",
      url: "https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/05/202605111250310617.pdf",
      publisher: "Central Board of Secondary Education (CBSE), CTET Unit",
      section: "Registration procedure, (c) Online uploading of scanned images",
      lastVerified: "2026-11-14",
    },
  },
];

// ---------------------------------------------------------------- UPESSC
// Uttar Pradesh Education Services Selection Commission (not UPSSSC). Every UPESSC exam is applied for
// through the myOTR portal (apply.upessc.org, linked from upessc.up.gov.in). The photo, signature and
// hand-written declaration are uploaded once in the OTR profile; exam applications only add certificate PDFs.

const UPESSC_SETS: RequirementSet[] = [
  {
    id: "upessc-otr-2026",
    name: "One Time Registration (myOTR), used for every UPESSC exam",
    photo: { kind: "photo", format: "JPG or PNG", minKB: 10, maxKB: 100, rules: ["Passport-size photograph"] },
    signature: { kind: "signature", format: "JPG or PNG", minKB: 10, maxKB: 100, rules: ["Upload your signature as an image"] },
    declaration: {
      kind: "declaration",
      format: "JPG or PNG",
      minKB: 10,
      maxKB: 100,
      rules: ["Write by hand the declaration the portal displays, then upload a photo or scan of it"],
    },
    notes: [
      "The manual gives no pixel size for any of the three images, only the format and file size.",
      "Creating the account also captures a live photograph with your camera (or a phone, through the “Live QR” option); the portal checks it for liveness and uses it as your photograph, including on the admit card. Keep the camera at eye level, use a plain, well-lit background, look straight at the camera, no cap, mask or dark glasses, face and both ears visible.",
      "Other OTR documents (photo ID proof, 10th, 12th, graduation and post-graduation marksheets) are PDFs of 20–200 KB.",
      "Exam applications reuse the OTR photo, signature and marksheets. The TGT (07/2026), Principal (08/2026) and Headmaster (09/2026) forms ask only for extra certificates, each a PDF of 20–200 KB (TGT advertisement para 2.14).",
    ],
    source: {
      title: "User Manual: myOTR Candidate Portal (English)",
      url: "https://apply.upessc.org/docs/OTR_User_Manual_English.pdf",
      publisher: "Uttar Pradesh Education Services Selection Commission (UPESSC)",
      section: "Section 2, Step-5 (live photograph) and section 4.6, Step-5: Documents",
      lastVerified: "2026-10-25",
    },
  },
];

// ---------------------------------------------------------------- UPTET (run by UPESSC)
// Advt. 10/2026 (UP-TET, February 2027), Hindi: para 5.2 makes the OTR-based online application mandatory; para 5.12
// asks for the signature and a passport-size photo in JPG or JPEG; para 5.13 asks for documents as PDF; para 5.6
// rejects forms without a photo of the prescribed size, a clear signature and the accepted declaration. The KB limits
// are those of the myOTR portal where the files are uploaded (UPESSC myOTR user manual, section 4.6, Step-5).

const UPTET_SETS: RequirementSet[] = [
  {
    id: "uptet-2027-advt-10-2026",
    name: "UP-TET February 2027 (Advt. 10/2026): primary and upper primary levels",
    photo: {
      kind: "photo",
      format: "JPG/JPEG",
      minKB: 10,
      maxKB: 100,
      rules: ["Passport-size photograph, JPG or JPEG (advertisement para 5.12)", "10–100 KB, the myOTR upload limit"],
    },
    signature: {
      kind: "signature",
      format: "JPG/JPEG",
      minKB: 10,
      maxKB: 100,
      rules: ["A clear signature, JPG or JPEG (para 5.6 and 5.12)", "10–100 KB, the myOTR upload limit"],
    },
    declaration: {
      kind: "declaration",
      format: "JPG/JPEG",
      minKB: 10,
      maxKB: 100,
      rules: ["Copy by hand the declaration myOTR shows, then upload a photo or scan of it", "10–100 KB"],
    },
    notes: [
      "One Time Registration (OTR) on upessc.up.gov.in is compulsory before the UP-TET form (para 5.2); the photo, signature and declaration are uploaded there.",
      "Creating the OTR account also takes a live photograph with your camera, or a phone through the “Live QR” option, used on the admit card: plain, well-lit background, face and both ears visible, no cap or dark glasses.",
      "Certificates and documents are uploaded as PDF (para 5.13).",
      "Apply and pay the fee from 24 November to 23 December 2026; corrections until 27 December 2026. Exam on 26 and 27 February 2027.",
    ],
    source: {
      title: "UPESSC Advertisement No. 10/2026: Uttar Pradesh Teacher Eligibility Test (UP-TET)",
      url: "https://upessc.up.gov.in/Advertisment/52a659bd-63ae-4890-a78e-4f1378a21f3a.pdf",
      publisher: "Uttar Pradesh Education Services Selection Commission (UPESSC)",
      section: "Paras 1, 5.2, 5.6, 5.12 and 5.13, pages 2 and 4, in Hindi",
      lastVerified: "2026-12-03",
    },
  },
];

// ---------------------------------------------------------------- UPSC (Common Application Form)
// "Instructions for uploading the photo & signature", linked from the Common Application Form on upsconline.nic.in and
// used for every UPSC exam (CSE, NDA, CDS and the rest). The NDA & NA (I) 2027 notice (Notice 03/2027-NDA-I, Note 2-4)
// points to these instructions. Photo: colour JPG, 20-200 KB, face at least 75% of the photo, plain white background.
// Signature: three signatures one below the other, one JPG, 20-100 KB, 350-500 pixels.

const UPSC_SETS: RequirementSet[] = [
  {
    id: "upsc-caf-2026",
    name: "Common Application Form (CAF), used for NDA, CDS, Civil Services and every UPSC exam",
    photo: {
      kind: "photo",
      fileName: "photo.jpg",
      format: "JPG",
      minKB: 20,
      maxKB: 200,
      faceCoverage: 75,
      rules: [
        "Latest passport-size colour photo in JPG, 20–200 KB, saved with the file name ‘photo’",
        "Face covers at least 75% (3/4th) of the photo, looking straight at the camera, both ears visible",
        "Plain white background; no shadows, no dark or coloured glasses, no uniform, eyes open",
      ],
    },
    signature: {
      kind: "signature",
      label: "Triple signature",
      fileName: "signature.jpg",
      format: "JPG",
      widthPx: 400,
      heightPx: 500,
      pixelBasis: "range",
      pixelRange: { min: 350, max: 500 },
      aspect: 400 / 500,
      minKB: 20,
      maxKB: 100,
      rules: [
        "Sign three times, one below the other, in black ink on plain white paper, with space between them",
        "Scan all three in one clear image, upright, saved as JPG with the file name ‘signature’",
        "20–100 KB and 350–500 pixels; files outside these are rejected",
      ],
    },
    livePhotoCapture: {
      rules: [
        "A live photo is also compulsory: capture it with this device's camera, or scan the QR code and use your phone",
        "Take it in good light with your face clearly visible; it is matched with the uploaded photo, and a mismatch stops the application",
      ],
    },
    notes: [
      "The uploaded photo and the live photo must look like the same person: use a recent photo.",
      "Category, disability and other certificates are PDFs of 50–300 KB.",
    ],
    source: {
      title: "Instructions for Uploading the Photo & Signature",
      url: "https://upsconline.nic.in/caf/assets/PDF/instruction-photo-signature-upload-upsc.pdf",
      publisher: "Union Public Service Commission (UPSC)",
      section: "Sections 1 to 3, pages 2 to 5",
      lastVerified: "2026-12-03",
    },
  },
];

// ---------------------------------------------------------------- Kerala PSC (One Time Registration, Thulasi)
// Kerala PSC's OTR instructions (otr123.pdf, Malayalam): photo 150 px × 200 px, at most 30 KB, with the candidate's name
// and the date the photo was taken printed on it; signature 150 px × 100 px, at most 30 KB. The photo instructions
// (photo_0.pdf) add: JPG, face and shoulders, white or light background, face straight and centred, eyes visible, no cap
// (except religious headwear) or goggles, and an uploaded photo stays valid for 10 years.

const KERALA_PSC_SETS: RequirementSet[] = [
  {
    id: "kerala-psc-otr",
    name: "One Time Registration (Thulasi profile), used for every Kerala PSC notification",
    photo: {
      kind: "photo",
      format: "JPG",
      widthPx: 150,
      heightPx: 200,
      pixelBasis: "stated",
      aspect: 150 / 200,
      maxKB: 30,
      rules: [
        "150 pixels wide × 200 pixels high, JPG, at most 30 KB",
        "Your name and the date the photo was taken must be printed on the photo, at the bottom",
        "Colour or black-and-white, face and shoulders clearly visible, on a white or light background",
        "Face straight on and in the centre, eyes clearly visible; no cap (religious headwear allowed) or goggles, not side-on",
      ],
    },
    signature: {
      kind: "signature",
      widthPx: 150,
      heightPx: 100,
      pixelBasis: "stated",
      aspect: 150 / 100,
      maxKB: 30,
      rules: ["Scanned signature, 150 pixels wide × 100 pixels high, at most 30 KB"],
    },
    notes: [
      "An uploaded photo stays valid for 10 years; a photo without the name and date can lead to the application being rejected at scrutiny.",
      "You declare in the profile that the photo is your own, taken within ten years, with your name and the photo date legible at the bottom.",
    ],
    source: {
      title: "One Time Registration: instructions to candidates (Malayalam)",
      url: "https://www.keralapsc.gov.in/sites/default/files/inline-files/otr123.pdf",
      publisher: "Kerala Public Service Commission",
      section: "Points 3 and 4; photo details from the Commission's “Instruction regarding photo”",
      lastVerified: "2026-12-07",
    },
  },
];

// ---------------------------------------------------------------- TNPSC (One Time Registration)
// TNPSC "Instructions to Applicants" (18.06.2026), paras 2-M to 2-O: a colour studio photo, 3.5 × 4.5 cm (130 × 170 px),
// face 3.0 cm (115 px) and the name and date of photography 1.5 cm (55 px) at the bottom, 20-50 KB, "Photograph.jpg",
// 200 DPI; phone photos and selfies are not accepted. Signature: inside a 6.0 × 2.0 cm box (230 × 75 px), blue or black
// ink, 200 DPI, 10-20 KB, "Signature.jpg".

const TNPSC_SETS: RequirementSet[] = [
  {
    id: "tnpsc-otr-2026",
    name: "One Time Registration, used for Group 1, 2, 4 and every TNPSC recruitment",
    photo: {
      kind: "photo",
      fileName: "Photograph.jpg",
      format: "JPG",
      widthPx: 130,
      heightPx: 170,
      pixelBasis: "stated",
      physical: "3.5 cm × 4.5 cm",
      aspect: 130 / 170,
      dpi: 200,
      minKB: 20,
      maxKB: 50,
      rules: [
        "Colour, passport size, white background, taken in a photo studio; front view showing both ears and part of the neck",
        "Your name and the date of photography (on or after the notification date) printed at the bottom",
        "130 px wide × 170 px high: the face in the top 115 px, the name and date in the bottom 55 px",
        "20–50 KB, 200 DPI, saved as Photograph.jpg",
        "Not accepted: phone photos, selfies, photocopies, family-function or tourist-place photos",
      ],
    },
    signature: {
      kind: "signature",
      fileName: "Signature.jpg",
      format: "JPG",
      widthPx: 230,
      heightPx: 75,
      pixelBasis: "stated",
      physical: "6.0 cm × 2.0 cm",
      aspect: 230 / 75,
      dpi: 200,
      minKB: 10,
      maxKB: 20,
      rules: [
        "Draw a 6.0 × 2.0 cm box on white paper and sign inside it with a blue or black pen",
        "Crop to the box: 230 × 75 px, 200 DPI, 10–20 KB, saved as Signature.jpg",
      ],
    },
    notes: [
      "An inappropriate photograph can get the application rejected after due process.",
      "Register once on apply.tnpscexams.in; each recruitment's application uses the OTR photo and signature.",
    ],
    source: {
      title: "Instructions to Applicants (updated 18.06.2026)",
      url: "https://tnpsc.gov.in/static_pdf/document/Instructions-to-Applicants%20-%2018.06.2026.pdf",
      publisher: "Tamil Nadu Public Service Commission (TNPSC)",
      section: "Paras 2-M, 2-N and 2-O",
      lastVerified: "2026-12-07",
    },
  },
];

// ---------------------------------------------------------------- BPSC (One Time Registration)
// Advt. 16/2026 (Assistant Education Development Officer, 935 posts, Hindi scan), para 9, OTR Step 6: the photo is a live
// photo taken with a web camera; one English and one Hindi signature are uploaded, each at most 20 KB, width 150-220 px
// and height 250-320 px. The OTR on bpsconline.bihar.gov.in is compulsory and serves every BPSC advertisement.

const BPSC_SETS: RequirementSet[] = [
  {
    id: "bpsc-otr-aedo-16-2026",
    name: "One Time Registration (used for every BPSC advertisement), as set out in Advt. 16/2026 (AEDO, 935 posts)",
    signature: {
      kind: "signature",
      widthPx: 200,
      heightPx: 300,
      pixelBasis: "range",
      pixelRange: { min: 150, max: 220 },
      heightRange: { min: 250, max: 320 },
      aspect: 200 / 300,
      maxKB: 20,
      rules: [
        "Upload two signatures: one in English and one in Hindi",
        "Each at most 20 KB, width 150–220 pixels and height 250–320 pixels",
      ],
    },
    livePhotoCapture: {
      rules: [
        "In OTR Step 6 your photo is captured live with a web camera; no photo file is uploaded",
        "Then upload the signatures, tick the declaration and select Submit and Lock Profile",
      ],
    },
    notes: [
      "OTR on bpsconline.bihar.gov.in is compulsory, and the same OTR is valid for every future BPSC advertisement; if you already have one, don't register again.",
      "AEDO (Advt. 16/2026): apply online from 1 to 31 December 2026; pay the fee by 30 December 2026. Fee ₹100, plus ₹200 biometric fee if you don't give an Aadhaar number.",
      "Keep 4 recent passport-size photos for document verification.",
    ],
    source: {
      title: "Advertisement No. 16/2026: Assistant Education Development Officer (Hindi)",
      url: "https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/AEDO-Advt-No.-16-2026_BPSC-20261126-d39c5b.pdf",
      publisher: "Bihar Public Service Commission (BPSC)",
      section: "Para 8 (dates) and para 9, One Time Registration Step 6, pages 6 and 8",
      lastVerified: "2026-12-07",
    },
  },
];

// ---------------------------------------------------------------- UPPSC (One Time Registration)
// UPPSC "Guidelines for Scanning Photograph with Signature" (OTR section): photo 5 cm wide × 6 cm high, less than 50 KB;
// signature 6 cm wide × 3 cm high, less than 30 KB; both 200 DPI, true colour; full signature in the box, not in capital
// letters. Pixels are not stated: the tool derives them from the print size at 200 DPI.

const UPPSC_SETS: RequirementSet[] = [
  {
    id: "uppsc-otr",
    name: "One Time Registration (OTR), used for UPPSC PCS, RO/ARO, lecturer and every UPPSC advertisement",
    photo: {
      kind: "photo",
      physical: "5 cm (width) × 6 cm (height)",
      widthPx: 394,
      heightPx: 472,
      pixelBasis: "derived",
      dpi: 200,
      aspect: 394 / 472,
      maxKB: 50,
      rules: ["5 cm wide × 6 cm high, 200 DPI, true colour", "Less than 50 KB"],
    },
    signature: {
      kind: "signature",
      physical: "6 cm (width) × 3 cm (height)",
      widthPx: 472,
      heightPx: 236,
      pixelBasis: "derived",
      dpi: 200,
      aspect: 472 / 236,
      maxKB: 30,
      rules: [
        "6 cm wide × 3 cm high, 200 DPI, true colour, less than 30 KB",
        "Your full signature (not initials), signed by you; signatures in CAPITAL LETTERS are not permitted",
      ],
    },
    notes: [
      "The signature is printed on the hall ticket; if your signature on the answer script doesn't match it, you are disqualified.",
      "The guidelines suggest pasting the photo on white paper, signing in the space below, scanning at 200 DPI and cropping each image to its size.",
      "Register once at otr.pariksha.nic.in (linked from uppsc.up.nic.in); UPPSC applications use the OTR number.",
    ],
    source: {
      title: "Guidelines for Scanning Photograph with Signature (OTR)",
      url: "https://uppsc.up.nic.in/CMS/OTR_DOC/OTR_PHOTO_INSTRUCTION.pdf",
      publisher: "Uttar Pradesh Public Service Commission (UPPSC)",
      section: "Size and dimension table, points 1 to 8",
      lastVerified: "2026-12-08",
    },
  },
];

// ---------------------------------------------------------------- RSSB / RSMSSB (Rajasthan)
// Rajasthan Staff Selection Board, "Steps to upload scanned photograph and signature" (Exam Guidelines, item 8): photo
// JPEG 3.5 × 4.5 cm, 240 × 320 to 480 × 640 px, 50-100 KB, recent colour, white or light background, face at least 50%,
// no mobile or self-made photo; signature in a 7 × 2 cm box, JPEG, 280 × 80 to 560 × 160 px, 20-50 KB, scanned (a phone
// photo of the signature is not accepted). The tool saves 360 × 480 and 420 × 120, inside both ranges.

const RSSB_SETS: RequirementSet[] = [
  {
    id: "rssb-photo-sign-guidelines",
    name: "RSSB (RSMSSB) online application forms: Patwari, LDC, CET and other Rajasthan Staff Selection Board posts",
    photo: {
      kind: "photo",
      format: "JPEG",
      physical: "3.5 cm × 4.5 cm",
      widthPx: 360,
      heightPx: 480,
      pixelBasis: "range",
      pixelRange: { min: 240, max: 480 },
      heightRange: { min: 320, max: 640 },
      aspect: 360 / 480,
      minKB: 50,
      maxKB: 100,
      rules: [
        "Latest colour photo (up to 6 months old); not a mobile or self-composed photo",
        "White or light-coloured background; the face fills at least 50% of the photo",
        "Face and head not covered by cloth, shade or hair; no black or sunglasses, and no flash glare on spectacles",
        "JPEG, 3.5 × 4.5 cm, between 240 × 320 and 480 × 640 pixels, 50–100 KB",
      ],
    },
    signature: {
      kind: "signature",
      format: "JPEG",
      physical: "7 cm × 2 cm",
      widthPx: 420,
      heightPx: 120,
      pixelBasis: "range",
      pixelRange: { min: 280, max: 560 },
      heightRange: { min: 80, max: 160 },
      aspect: 420 / 120,
      minKB: 20,
      maxKB: 50,
      rules: [
        "Sign inside a 7 cm × 2 cm box on white A4 paper with a black or dark blue pen, then scan it",
        "JPEG, between 280 × 80 and 560 × 160 pixels, 20–50 KB; a photo of the signature taken with a mobile phone is not accepted",
      ],
    },
    notes: [
      "Unclear photos or signatures can get the application rejected; at the exam your photo and signature must match the ones on your form and admit card.",
      "Applications go through the Rajasthan recruitment portal (recruitment.rajasthan.gov.in) with your SSO ID and One Time Registration.",
    ],
    source: {
      title: "Steps to upload scanned photograph and signature",
      url: "https://rssb.rajasthan.gov.in/storage/guideline_item/1634728462.pdf",
      publisher: "Rajasthan Staff Selection Board (RSSB, formerly RSMSSB)",
      section: "Points 1(a)–(l) photograph and 2(a)–(i) signature",
      lastVerified: "2026-12-08",
    },
  },
];

// ---------------------------------------------------------------- MPSC (Maharashtra, profile on mpsconline.gov.in)
// MPSC "Instructions for Filling the Application Form" (mpsconline.gov.in): photo in formals on a solid-colour background
// (preferably blue, green or red), passport-size colour, full face, 3.5 × 4.5 cm, at most 50 KB, JPG/JPEG; signature in
// black ink on white paper, 3.5 × 1.5 cm, at most 50 KB, JPG/JPEG; file names at most 10 characters; no watermark or
// scanning-app name. No pixels or DPI are stated: the tool derives pixels at 200 DPI and saves short file names.

const MPSC_SETS: RequirementSet[] = [
  {
    id: "mpsc-online-profile",
    name: "Online profile (one-time), used for every MPSC advertisement: Rajyaseva, Group B and C, and the rest",
    photo: {
      kind: "photo",
      fileName: "photo.jpg",
      format: "JPG/JPEG",
      physical: "3.5 cm (breadth) × 4.5 cm (height)",
      widthPx: 276,
      heightPx: 354,
      pixelBasis: "derived",
      dpi: 200,
      aspect: 276 / 354,
      maxKB: 50,
      rules: [
        "Passport-size colour photo in formals, full face, directly facing the camera; no shadows or red eyes",
        "Solid-colour background, preferably blue, green or red",
        "3.5 cm × 4.5 cm, at most 50 KB, .jpg or .jpeg, file name of at most 10 characters",
        "No watermark, stamp or scanning-app name on the image",
      ],
    },
    signature: {
      kind: "signature",
      fileName: "sign.jpg",
      format: "JPG/JPEG",
      physical: "3.5 cm (breadth) × 1.5 cm (height)",
      widthPx: 276,
      heightPx: 118,
      pixelBasis: "derived",
      dpi: 200,
      aspect: 276 / 118,
      maxKB: 50,
      rules: [
        "Sign with black ink on blank white paper and scan it; signed only by you",
        "3.5 cm × 1.5 cm, at most 50 KB, .jpg or .jpeg, file name of at most 10 characters, no watermark",
      ],
    },
    notes: [
      "The profile is created once in six steps; step 6 uploads the photo and signature, then you submit and lock the profile before applying.",
      "This tool saves the files as photo.jpg and sign.jpg so the names stay within MPSC's 10-character limit.",
    ],
    source: {
      title: "Instructions for Filling the Application Form",
      url: "https://mpsconline.gov.in/Guidelines/Instructions_for_Filling_the_Application_Form.pdf",
      publisher: "Maharashtra Public Service Commission (MPSC)",
      section: "Points c (photograph) and d (signature)",
      lastVerified: "2026-12-08",
    },
  },
];

// ---------------------------------------------------------------- UP B.Ed JEE (Bundelkhand University, Jhansi)
// Information Brochure, UP B.Ed JEE 2026-28 (Hindi, Kruti Dev text), page 11, instruction 16: upload a recent colour
// front-face photograph, both index finger impressions and the signature "in (35mm X 45mm) size", each a JPG computer
// file of at most 50 KB; blurred photos or photos with dark glasses are not accepted. Instruction 15 adds a photo
// identity card upload. The 35 × 45 mm is applied to the photo only (a signature box of that shape would be unusual,
// and the brochure gives no other size), so the signature and finger marks get the 50 KB JPG limit alone. Photo pixels
// are derived at 200 DPI. The 2026 cycle took applications on bujhansi.ac.in from 10 Feb to 30 Apr 2026.

const UP_BED_JEE_SETS: RequirementSet[] = [
  {
    id: "up-bed-jee-2026-28",
    name: "UP B.Ed JEE 2026-28: joint B.Ed entrance, Bundelkhand University, Jhansi",
    photo: {
      kind: "photo",
      format: "JPG",
      physical: "35 mm × 45 mm",
      widthPx: 276,
      heightPx: 354,
      pixelBasis: "derived",
      aspect: 276 / 354,
      dpi: 200,
      maxKB: 50,
      rules: [
        "Recent colour photograph, face to the front",
        "35 mm × 45 mm, JPG of at most 50 KB",
        "Not blurred, and not taken with dark glasses",
      ],
    },
    signature: {
      kind: "signature",
      format: "JPG",
      maxKB: 50,
      rules: ["Clear signature, JPG of at most 50 KB", "Sign in dark ink on white paper, then scan or photograph it"],
    },
    thumb: {
      kind: "thumb",
      label: "Index finger impressions (left and right)",
      format: "JPG",
      maxKB: 50,
      rules: [
        "Both index fingers, each uploaded as its own JPG of at most 50 KB",
        "Press the finger on an ink pad, then on plain white paper",
        "No index finger? Use another finger or the thumb of the same hand",
      ],
    },
    notes: [
      "Apply online on bujhansi.ac.in in three steps: registration, the application form, then the fee.",
      "A photo identity card is also uploaded with the form (instruction 15).",
      "Paste the same photo on the printed admit card, sign it and put both index finger impressions on it; bring two copies on exam day.",
    ],
    source: {
      title: "Information Brochure: Uttar Pradesh Joint B.Ed. Entrance Examination 2026-28",
      url: "https://bujhansi.ac.in/media/c4znv2bk/informationbrochure_upbedjee_2026.pdf",
      publisher: "Bundelkhand University, Jhansi",
      section: "Online application instructions 15 and 16, page 11, in Hindi",
      lastVerified: "2026-12-17",
    },
  },
];

// ---------------------------------------------------------------- Rajasthan PTET (VMOU Kota)
// PTET-2026 guidelines from Vardhman Mahaveer Open University, Kota (Hindi), page 7: scan a recent passport-size colour
// photo, the thumb impression and the signature separately in JPG/JPEG, each at most 100 KB. No pixel size is given.
// Notification 1/2026 (18 Feb 2026) invited applications on ptetvmoukota2026.in.

const PTET_SETS: RequirementSet[] = [
  {
    id: "ptet-2026",
    name: "PTET 2026: two-year B.Ed entrance, Rajasthan (VMOU Kota)",
    photo: {
      kind: "photo",
      format: "JPG/JPEG",
      maxKB: 100,
      rules: ["Recent passport-size colour photograph", "JPG or JPEG of at most 100 KB"],
    },
    signature: {
      kind: "signature",
      format: "JPG/JPEG",
      maxKB: 100,
      rules: ["Scanned separately, JPG or JPEG of at most 100 KB", "Sign in dark ink on white paper"],
    },
    thumb: {
      kind: "thumb",
      label: "Thumb impression",
      format: "JPG/JPEG",
      maxKB: 100,
      rules: ["Scanned separately, JPG or JPEG of at most 100 KB", "Press the thumb on an ink pad, then on plain white paper"],
    },
    notes: [
      "Apply online on the PTET website, yourself or through an e-Mitra kiosk.",
      "Keep your Class 10 and 12 mark sheets, category, domicile and other certificates and bank passbook details at hand while filling the form.",
      "Errors in the form can bar you from the exam or make you ineligible even after the result, so check it before submitting.",
    ],
    source: {
      title: "PTET-2026 Guidelines (instructions for the online application)",
      url: "https://ptetvmoukota2026.in/PdFDocs/new_Guidelines%20PTET-2026.pdf",
      publisher: "Vardhman Mahaveer Open University (VMOU), Kota",
      section: "Page 7, in Hindi",
      lastVerified: "2026-12-17",
    },
  },
];

// ---------------------------------------------------------------- Rajasthan BSTC / Pre D.El.Ed (VMOU Kota)
// Pre D.El.Ed 2026 guidelines ("Disha Nirdesh", Hindi), page 5: the same wording as PTET — scan a recent passport-size
// colour photo, the thumb impression and the signature separately in JPG/JPEG, each at most 100 KB. No pixel size.
// The 2026 form ran on predeledraj2026.com from 2 Dec 2025, extended to 2 Apr 2026.

const BSTC_SETS: RequirementSet[] = [
  {
    id: "pre-deled-2026",
    name: "Pre D.El.Ed (BSTC) 2026: D.El.Ed entrance, Rajasthan (VMOU Kota)",
    photo: {
      kind: "photo",
      format: "JPG/JPEG",
      maxKB: 100,
      rules: ["Latest passport-size colour photograph", "JPG or JPEG of at most 100 KB"],
    },
    signature: {
      kind: "signature",
      format: "JPG/JPEG",
      maxKB: 100,
      rules: ["Scanned on its own, JPG or JPEG of at most 100 KB"],
    },
    thumb: {
      kind: "thumb",
      label: "Thumb impression",
      format: "JPG/JPEG",
      maxKB: 100,
      rules: ["Scanned on its own, JPG or JPEG of at most 100 KB"],
    },
    notes: [
      "Apply online on the Pre D.El.Ed website run by VMOU, Kota.",
      "Keep your mark sheets, category and domicile certificates at hand while you fill the form.",
    ],
    source: {
      title: "Pre D.El.Ed 2026 Guidelines (Disha Nirdesh)",
      url: "https://predeledraj2026.com/DOCS/doc/Pre_D_El_Ed_DISHA_NIRDESH_1.pdf",
      publisher: "Vardhman Mahaveer Open University (VMOU), Kota",
      section: "Page 5, general instructions, in Hindi",
      lastVerified: "2026-12-17",
    },
  },
];

// ---------------------------------------------------------------- Bihar B.Ed CET (2026: BRABU, Muzaffarpur)
// CET-B.Ed 2026 prospectus, page 5, instruction 4: a recent front-face colour photograph and signature "in 35 mm × 45 mm
// size", each a JPG of at most 100 KB; page 20 adds that the signature is made with a black ball pen on a white sheet.
// As with UP B.Ed JEE, the 35 × 45 mm is applied to the photo only. The PDF is hosted on the portal's CDN
// (cloudfront) and linked from biharcetbed-brabu.in. Applications ran 27 Apr – 18 May 2026.

const BIHAR_BED_CET_SETS: RequirementSet[] = [
  {
    id: "bihar-cet-bed-2026",
    name: "Bihar CET-B.Ed 2026: two-year B.Ed entrance (B.R.A. Bihar University, Muzaffarpur)",
    photo: {
      kind: "photo",
      format: "JPG",
      physical: "35 mm × 45 mm",
      widthPx: 276,
      heightPx: 354,
      pixelBasis: "derived",
      aspect: 276 / 354,
      dpi: 200,
      maxKB: 100,
      rules: ["Recent front-face colour photograph", "35 mm × 45 mm, JPG of at most 100 KB"],
    },
    signature: {
      kind: "signature",
      format: "JPG",
      maxKB: 100,
      rules: ["Sign with a black ball pen on a white sheet", "JPG of at most 100 KB"],
    },
    notes: [
      "Apply online on the Bihar CET-B.Ed website; keep an e-mail ID, mobile number and your certificates ready.",
      "Keep the printout of the online form and your registration details for later.",
    ],
    source: {
      title: "Prospectus: Bihar Combined Entrance Test B.Ed. 2026",
      url: "https://d16rxdsdysn1nu.cloudfront.net/ums/cetbed-brabu/2026/notices/1777289328_prospectus-cet-bed2026.pdf",
      publisher: "B.R. Ambedkar Bihar University, Muzaffarpur (nodal university, CET-B.Ed 2026)",
      section: "Page 5, instruction 4, and page 20",
      lastVerified: "2026-12-17",
    },
  },
];

// ---------------------------------------------------------------- Bihar DCECE (BCECE Board)
// DCECE (PE/PMM/PM) 2026 prospectus (Hindi, image pages): para 10.1 (e), printed page 9 — upload a high-contrast colour
// passport-size photo and a signature in Hindi or English; the photo must be taken with a placard showing the name and
// the date of the photo, and a live photograph is also uploaded. Para 11.2, printed page 11 — 3.5 cm × 4.5 cm, studio
// photo with the placard, taken on or after 1 Jan 2026, both ears visible, not over/under-exposed, no cap or dark
// glasses, else the form is cancelled. File-size limits are only on the portal, so none are applied here. Photo
// pixels derived at 200 DPI. Applications ran 19 Mar – 21 Apr 2026.

const DCECE_SETS: RequirementSet[] = [
  {
    id: "dcece-pe-pmm-pm-2026",
    name: "DCECE (PE/PMM/PM) 2026: Bihar Polytechnic and Paramedical entrance",
    photo: {
      kind: "photo",
      format: "JPG",
      physical: "3.5 cm × 4.5 cm",
      widthPx: 276,
      heightPx: 354,
      pixelBasis: "derived",
      aspect: 276 / 354,
      dpi: 200,
      rules: [
        "Passport-size colour photo with high contrast, taken in a studio",
        "Hold a placard showing your name and the date the photo was taken",
        "Both ears visible; not blurred, over- or under-exposed; no cap or dark glasses",
        "The file-size limit is shown on the application portal",
      ],
    },
    signature: {
      kind: "signature",
      format: "JPG",
      rules: ["Your signature in Hindi or English", "The file-size limit is shown on the application portal"],
    },
    livePhotoCapture: { rules: ["A live photograph is also taken and uploaded while you fill in the form"] },
    notes: [
      "The 2026 prospectus required the placard photo to be taken on or after 1 January 2026.",
      "After downloading the confirmation page, paste the photo and sign in full in both Hindi and English.",
    ],
    source: {
      title: "DCECE (PE/PMM/PM) 2026 Prospectus",
      url: "https://bceceboard.bihar.gov.in/pdf_Pros/PROS_DCECE26.pdf",
      publisher: "Bihar Combined Entrance Competitive Examination Board (BCECEB)",
      section: "Para 10.1 (e), printed page 9, and para 11.2, printed page 11, in Hindi",
      lastVerified: "2026-12-17",
    },
  },
];

// ---------------------------------------------------------------- Bihar Police constable (CSBC)
// CSBC Advertisement 01/2025 (19,838 constables, Bihar Police and BSAP; Hindi, Kruti Dev text), page 12, online application
// instructions: upload (i) the candidate's colour photograph, taken within two months, white background, 15–25 KB, in
// .jpg/.jpeg/.gif, and (ii) the signature in English and in Hindi, separately, in black or blue ink on a white background,
// each 15–25 KB in .jpg/.jpeg/.gif. Not following these, or uploading someone else's photo or signature, cancels the
// application. No pixel size. The Hindi signature uses the declaration slot, labelled so the tool calls it a signature.
// The 2025 form ran 18 Mar – 18 Apr 2025.

const BIHAR_POLICE_SETS: RequirementSet[] = [
  {
    id: "csbc-constable-01-2025",
    name: "CSBC Constable, Advt. 01/2025: Bihar Police and Bihar Special Armed Police (19,838 posts)",
    photo: {
      kind: "photo",
      format: "JPG/JPEG/GIF",
      minKB: 15,
      maxKB: 25,
      rules: ["Colour photograph taken within the last two months", "White background", "15–25 KB, JPG, JPEG or GIF"],
    },
    signature: {
      kind: "signature",
      label: "Signature in English",
      format: "JPG/JPEG/GIF",
      minKB: 15,
      maxKB: 25,
      rules: ["Your signature in English, in black or blue ink", "On a white background", "15–25 KB, a separate file from the Hindi one"],
    },
    declaration: {
      kind: "declaration",
      label: "Signature in Hindi",
      format: "JPG/JPEG/GIF",
      minKB: 15,
      maxKB: 25,
      rules: ["Your signature in Hindi, in black or blue ink", "On a white background", "15–25 KB, a separate file from the English one"],
    },
    notes: [
      "Apply online through the link on csbc.bihar.gov.in: register first, then log in to fill the second part and upload the files.",
      "Uploading another person's photo or signature, or an unrelated image, cancels the application.",
      "Keep the acknowledgement with your photo; quote it when writing to CSBC.",
    ],
    source: {
      title: "CSBC Advertisement No. 01/2025: Constable in Bihar Police and Bihar Special Armed Police",
      url: "https://csbc.bihar.gov.in/Advt/Advt-01-2025-Constables.pdf",
      publisher: "Central Selection Board of Constable (CSBC), Bihar",
      section: "Page 12, online application instructions, in Hindi",
      lastVerified: "2026-12-20",
    },
  },
];

// ---------------------------------------------------------------- HTET (Haryana TET, BSEH Bhiwani)
// HTET-2026 Information Bulletin (scanned, 37 pages), section 12 "Application procedure (online)", printed pages 18–19:
// upload the latest coloured photograph and signature (white background, at least 60% visibility) and the thumb
// impression, all in JPG only. Sizes: thumb impression 10–30 KB, signature 10–20 KB, photo 20–50 KB, and the photo's
// dimension 3.5 cm (width) × 4.5 cm (height) only. Section 17(iv): the photo and signature on the admit card are also
// printed on the certificate. Photo pixels derived at 200 DPI. HTET-2026 applications closed 27 Nov 2026 (BSEH
// circular 26, 25 Nov 2026); the exam is on 26–27 Dec 2026.

const HTET_SETS: RequirementSet[] = [
  {
    id: "htet-2026",
    name: "HTET 2026: Haryana Teacher Eligibility Test, Levels 1, 2 and 3 (BSEH Bhiwani)",
    photo: {
      kind: "photo",
      format: "JPG",
      physical: "3.5 cm × 4.5 cm",
      widthPx: 276,
      heightPx: 354,
      pixelBasis: "derived",
      aspect: 276 / 354,
      dpi: 200,
      minKB: 20,
      maxKB: 50,
      rules: [
        "Latest coloured photograph on a white background, face clearly visible",
        "3.5 cm wide × 4.5 cm high only",
        "JPG of 20–50 KB",
      ],
    },
    signature: {
      kind: "signature",
      format: "JPG",
      minKB: 10,
      maxKB: 20,
      rules: ["Sign on white paper so the signature is clearly visible", "JPG of 10–20 KB"],
    },
    thumb: {
      kind: "thumb",
      label: "Thumb impression",
      format: "JPG",
      minKB: 10,
      maxKB: 30,
      rules: ["A clear, properly inked thumb impression on white paper", "JPG of 10–30 KB"],
    },
    notes: [
      "Apply online through the HTET link on bseh.org.in: fill the form, upload the three images, pay the fee, then print the confirmation page.",
      "The photo is matched with you at the exam centre, and the photo and signature from the admit card are printed on the HTET certificate.",
      "Photo, signature and thumb impression can be changed only in the correction window the Board announces.",
    ],
    source: {
      title: "Information Bulletin: Haryana Teacher Eligibility Test (HTET) 2026",
      url: "https://htet2026.org/htet2023/Information_Bulletin%20HTET-2026.pdf",
      publisher: "Board of School Education Haryana (BSEH), Bhiwani",
      section: "Section 12, application procedure, printed pages 18–19",
      lastVerified: "2026-12-20",
    },
  },
];

// ---------------------------------------------------------------- Agniveervayu (Indian Air Force)
// IAF recruitment portal, Agniveervayu "Upload documents" page (iafrecruitment.edcil.co.in/agniveervayu/uploadDoc.html):
// a recent passport-size colour photo taken holding a black slate with the name and the photo date in white chalk
// capitals, JPG 100–200 KB, matched against a live image captured during registration; left thumb impression JPG
// 50–100 KB; candidate's signature JPG 80–150 KB; a parent's signature, 80–150 KB, if the candidate is under 18. No
// pixel size is given, so files keep their own dimensions. The parent's signature uses the declaration slot, labelled
// so the tool calls it a signature. Intakes are recruited twice a year; the 01/2027 registration ran in January 2026.

const AGNIVEER_VAYU_SETS: RequirementSet[] = [
  {
    id: "agniveervayu-online-registration",
    name: "Agniveervayu online registration (Indian Air Force, Agnipath scheme)",
    photo: {
      kind: "photo",
      format: "JPEG/JPG",
      minKB: 100,
      maxKB: 200,
      rules: [
        "Recent passport-size colour photo, front portrait, no headgear (except for Sikhs)",
        "Hold a black slate in front of your chest with your name and the date of the photo written in white chalk, in capital letters",
        "JPEG/JPG of 100–200 KB",
      ],
    },
    signature: {
      kind: "signature",
      format: "JPEG/JPG",
      minKB: 80,
      maxKB: 150,
      rules: ["Sign on plain white paper and scan it properly", "JPEG/JPG of 80–150 KB"],
    },
    thumb: {
      kind: "thumb",
      label: "Left thumb impression",
      format: "JPEG/JPG",
      minKB: 50,
      maxKB: 100,
      rules: ["Ink your left thumb on a stamp pad and press it on plain blank paper", "JPEG/JPG of 50–100 KB"],
    },
    declaration: {
      kind: "declaration",
      label: "Parent's signature",
      format: "JPEG/JPG",
      minKB: 80,
      maxKB: 150,
      rules: ["Only if you are under 18 on the day you apply", "Your parent signs on plain white paper", "JPEG/JPG of 80–150 KB"],
    },
    livePhotoCapture: {
      rules: [
        "A live image is captured with your webcam during registration",
        "Your face in the uploaded photo is matched with the live image; you can submit only if they match",
      ],
    },
    notes: [
      "Register online on the IAF recruitment portal (iafrecruitment.edcil.co.in) when an Agniveervayu intake is announced.",
      "Keep the photo, thumb impression and signatures ready before you start, with a working webcam for the live photo.",
    ],
    source: {
      title: "Agniveervayu: documents to upload (IAF recruitment portal)",
      url: "https://iafrecruitment.edcil.co.in/agniveervayu/uploadDoc.html",
      publisher: "Indian Air Force, Central Airmen Selection Board",
      section: "Upload documents page",
      lastVerified: "2026-12-24",
    },
  },
];

// ---------------------------------------------------------------- Army Agniveer (Join Indian Army)
// Indian Army "e-Book: An illustrative guidance for Agniveers" (amended 11 Feb 2026, joinindianarmy.nic.in), Part VI,
// para 17.10, page 28: in the online application the candidate uploads a recent colour passport-size photograph of
// 5–20 KB and a scanned signature of 5–10 KB. No pixel size or file format is stated (the tool saves JPG). Para 17.1:
// Agniveer applications generally open in February/March; registration on JIA is through Aadhaar or the
// matriculation certificate via DigiLocker.

const ARMY_AGNIVEER_SETS: RequirementSet[] = [
  {
    id: "army-agniveer-online-application",
    name: "Agniveer online application (Indian Army, Join Indian Army website)",
    photo: {
      kind: "photo",
      format: "JPG",
      minKB: 5,
      maxKB: 20,
      rules: ["Recent colour passport-size photograph", "5–20 KB"],
    },
    signature: {
      kind: "signature",
      format: "JPG",
      minKB: 5,
      maxKB: 10,
      rules: ["Scanned signature", "5–10 KB"],
    },
    notes: [
      "Register on joinindianarmy.nic.in first, with your Aadhaar number or matriculation certificate through DigiLocker; your name and date of birth must match the Class 10 certificate.",
      "Agniveer applications generally open in February or March; the photo and signature are uploaded right after the personal details.",
      "No pixel size or file type is specified; the tool saves a JPG inside the KB range.",
    ],
    source: {
      title: "e-Book: An Illustrative Guidance for Agniveers (amended 11 Feb 2026)",
      url: "https://joinindianarmy.nic.in/writereaddata/Portal/Images/pdf/Amdt_e_Book_Agniveer_and_Recruitment_Process_11_FEB_2026.pdf",
      publisher: "Indian Army, Join Indian Army (Directorate General of Recruiting)",
      section: "Part VI, online application procedure, para 17.10, page 28",
      lastVerified: "2026-12-24",
    },
  },
];

// ---------------------------------------------------------------- Applications

export const APPLICATIONS = {
  ssc: { name: "SSC", fullName: "Staff Selection Commission", sets: SSC_SETS },
  upsc: { name: "UPSC", fullName: "Union Public Service Commission", sets: UPSC_SETS },
  ibps: { name: "IBPS", fullName: "Institute of Banking Personnel Selection", sets: IBPS_SETS },
  sbi: { name: "SBI", fullName: "State Bank of India", sets: SBI_SETS },
  neet: { name: "NEET", fullName: "National Eligibility cum Entrance Test (UG), conducted by NTA", sets: NEET_SETS },
  jee: { name: "JEE Main", fullName: "Joint Entrance Examination (Main), conducted by NTA", sets: JEE_SETS },
  rrb: { name: "RRB", fullName: "Railway Recruitment Boards (Indian Railways)", sets: RRB_SETS },
  rrc: { name: "RRC Central Railway", fullName: "Railway Recruitment Cell, Central Railway", sets: RRC_SETS },
  rbi: { name: "RBI", fullName: "Reserve Bank of India Services Board", sets: RBI_SETS },
  armyAgniveer: { name: "Army Agniveer", fullName: "Agniveer, Indian Army (Agnipath scheme)", sets: ARMY_AGNIVEER_SETS },
  agniveerVayu: { name: "Agniveervayu", fullName: "Agniveervayu, Indian Air Force (Agnipath scheme)", sets: AGNIVEER_VAYU_SETS },
  nabard: { name: "NABARD", fullName: "National Bank for Agriculture and Rural Development", sets: NABARD_SETS },
  indianBank: { name: "Indian Bank", fullName: "Indian Bank (public sector bank)", sets: INDIAN_BANK_SETS },
  kea: { name: "KEA", fullName: "Karnataka Examinations Authority", sets: KEA_SETS },
  afcat: { name: "AFCAT", fullName: "Air Force Common Admission Test (Indian Air Force)", sets: AFCAT_SETS },
  cuet: { name: "CUET", fullName: "Common University Entrance Test (UG), conducted by NTA", sets: CUET_SETS },
  upPolice: { name: "UP Police", fullName: "Uttar Pradesh Police Recruitment and Promotion Board (UPPRPB)", sets: UP_POLICE_SETS },
  uksssc: { name: "UKSSSC", fullName: "Uttarakhand Subordinate Service Selection Commission", sets: UKSSSC_SETS },
  gujaratPolice: { name: "Gujarat Police", fullName: "Gujarat Police Recruitment Board (GPRB), applications on OJAS", sets: GUJARAT_POLICE_SETS },
  gds: { name: "India Post GDS", fullName: "Gramin Dak Sevak online engagement, Department of Posts", sets: GDS_SETS },
  mhtCet: { name: "MHT CET", fullName: "MHT CET, conducted by the State CET Cell, Maharashtra", sets: MHT_CET_SETS },
  kcet: { name: "KCET", fullName: "Karnataka Common Entrance Test (UGCET), conducted by KEA", sets: KCET_SETS },
  ctet: { name: "CTET", fullName: "Central Teacher Eligibility Test, conducted by CBSE", sets: CTET_SETS },
  sarathi: { name: "Driving licence", fullName: "Parivahan Sarathi (driving and learner's licence)", sets: SARATHI_SETS },
  eci: { name: "Voter ID", fullName: "Election Commission of India (voter ID / EPIC)", sets: ECI_SETS },
  indiaVisa: { name: "Indian visa", fullName: "Indian visa online application, Government of India", sets: INDIA_VISA_SETS },
  pan: { name: "PAN card", fullName: "PAN (Permanent Account Number), Income Tax Department", sets: PAN_SETS },
  upsssc: { name: "UPSSSC", fullName: "Uttar Pradesh Subordinate Services Selection Commission", sets: UPSSSC_SETS },
  dsssb: { name: "DSSSB", fullName: "Delhi Subordinate Services Selection Board", sets: DSSSB_SETS },
  upessc: { name: "UPESSC", fullName: "Uttar Pradesh Education Services Selection Commission", sets: UPESSC_SETS },
  mpsc: { name: "MPSC", fullName: "Maharashtra Public Service Commission", sets: MPSC_SETS },
  rssb: { name: "RSSB (RSMSSB)", fullName: "Rajasthan Staff Selection Board", sets: RSSB_SETS },
  uppsc: { name: "UPPSC", fullName: "Uttar Pradesh Public Service Commission", sets: UPPSC_SETS },
  bpsc: { name: "BPSC", fullName: "Bihar Public Service Commission", sets: BPSC_SETS },
  tnpsc: { name: "TNPSC", fullName: "Tamil Nadu Public Service Commission", sets: TNPSC_SETS },
  keralaPsc: { name: "Kerala PSC", fullName: "Kerala Public Service Commission", sets: KERALA_PSC_SETS },
  uptet: { name: "UPTET", fullName: "Uttar Pradesh Teacher Eligibility Test, conducted by UPESSC", sets: UPTET_SETS },
  upBedJee: { name: "UP B.Ed JEE", fullName: "Uttar Pradesh Joint B.Ed. Entrance Examination, conducted by Bundelkhand University, Jhansi", sets: UP_BED_JEE_SETS },
  ptet: { name: "PTET", fullName: "Pre Teacher Education Test, Rajasthan, conducted by VMOU Kota", sets: PTET_SETS },
  bstc: { name: "BSTC (Pre D.El.Ed)", fullName: "Pre D.El.Ed (BSTC) entrance, Rajasthan, conducted by VMOU Kota", sets: BSTC_SETS },
  biharBedCet: { name: "Bihar B.Ed CET", fullName: "Bihar Combined Entrance Test for B.Ed", sets: BIHAR_BED_CET_SETS },
  dcece: { name: "DCECE", fullName: "Diploma Certificate Entrance Competitive Examination, Bihar (BCECEB)", sets: DCECE_SETS },
  biharPolice: { name: "Bihar Police (CSBC)", fullName: "Central Selection Board of Constable, Bihar", sets: BIHAR_POLICE_SETS },
  htet: { name: "HTET", fullName: "Haryana Teacher Eligibility Test, conducted by BSEH Bhiwani", sets: HTET_SETS },
} satisfies Record<string, ApplicationRequirements>;

export type ApplicationId = keyof typeof APPLICATIONS;
