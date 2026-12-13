import { CmsPost, FaqItem, StudyMaterial } from '../types';

export const HERO_STUDY_IMAGE = '/src/assets/images/hero_orange_study_hub_1797075223398.jpg';
export const FORMULA_CARDS_IMAGE = '/src/assets/images/formula_cards_showcase_1797074527905.jpg';

export const LIBRARY_STATS = [
  { label: 'Verified Study PDFs', value: '13 Packs', detail: 'Books, PYQs, Mocks, Notes & Formulas' },
  { label: 'PYQ Archive Span', value: '2019–2026', detail: 'Shift-wise Main & Advanced solutions' },
  { label: 'Subject Coverage', value: 'PCM Full', detail: 'Physics, Chemistry & Mathematics' },
  { label: 'Student Locker', value: 'Instant PDF', detail: 'Direct download + cloud bookmarks' },
];

export const JEE_MATERIALS: StudyMaterial[] = [
  {
    id: 'book-hc-verma-physics',
    slug: 'concepts-of-physics-mechanics-electrodynamics-pdf',
    title: 'Concepts of Physics Vol. 1 & 2 — Complete Chapter Guide & Solved Exercises',
    authorOrSource: 'H.C. Verma Study Compendium',
    materialType: 'JEE Books',
    subject: 'Physics',
    examTrack: 'Both',
    editionOrYear: '2026 Revised Edition',
    pageCount: 148,
    fileSizeLabel: '4.2 MB',
    summary:
      'Foundational theory derivations, conceptual objective questions, and step-by-step exercise solutions spanning Kinematics, Rotational Dynamics, Electrostatics, and Optics.',
    topics: [
      'Kinematics, Newton’s Laws & Friction Constraints',
      'Work, Energy & Rotational Moment of Inertia',
      'Electrostatics, Gauss’s Law & Capacitors',
      'Current Electricity, Magnetic Fields & EMI',
    ],
    filename: 'jeestudio-concepts-of-physics-guide.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: 'Chapter 1: Rotational Dynamics & Rolling Motion',
        keyPoints: [
          'For pure rolling without slipping on an incline of angle theta, friction is static and adjusts up to mu_s * N.',
          'Parallel Axis Theorem applies to any rigid body geometry: I = I_cm + M * d^2.',
          'Angular momentum is conserved about any fixed point if net external torque about that point vanishes.',
        ],
        formulas: [
          'a_cm = (g * sin(theta)) / (1 + I_cm / (M * R^2))',
          'KE_total = (1/2)*M*v_cm^2 + (1/2)*I_cm*omega^2',
          'tau_net = dL / dt = I * alpha',
        ],
        sampleProblem: {
          prompt:
            'A solid sphere of mass M and radius R rolls without slipping down a 30-degree incline. Find its linear acceleration.',
          solution:
            'For a solid sphere, I_cm = (2/5)MR^2. Using a_cm = g*sin(30) / (1 + 2/5) = (g/2) / (7/5) = 5g / 14.',
        },
      },
      {
        pageNumber: 2,
        heading: 'Chapter 2: Gauss’s Law & Electrostatic Energy',
        keyPoints: [
          'Electric flux through a closed Gaussian surface depends strictly on enclosed net charge Q_in / epsilon_0.',
          'Inside a uniformly charged non-conducting sphere, radial field scales linearly with distance r from center.',
          'Electrostatic energy density in free space equals (1/2) * epsilon_0 * E^2.',
        ],
        formulas: [
          'Phi_E = integral(E . dA) = Q_enclosed / epsilon_0',
          'E_inside(r) = (rho * r) / (3 * epsilon_0)',
          'U_capacitor = (1/2) * C * V^2 = Q^2 / (2 * C)',
        ],
        sampleProblem: {
          prompt:
            'Two concentric conducting shells of radii a and b carry charges +Q and -2Q. Find the potential difference V(a) - V(b).',
          solution:
            'Only the inner charge +Q creates field between r=a and r=b. Integrating E = Q/(4*pi*epsilon_0*r^2) from b to a yields V(a)-V(b) = (Q / 4*pi*epsilon_0) * (1/a - 1/b).',
        },
      },
    ],
  },
  {
    id: 'book-irodov-advanced',
    slug: 'irodov-selected-jee-advanced-physics-problems',
    title: 'Problems in General Physics — Selected JEE Advanced Set with Solutions',
    authorOrSource: 'I.E. Irodov Curated Workbook',
    materialType: 'JEE Books',
    subject: 'Physics',
    examTrack: 'JEE Advanced',
    editionOrYear: 'Advanced Edition',
    pageCount: 96,
    fileSizeLabel: '3.1 MB',
    summary:
      'High-rigor multi-concept problems filtered strictly for JEE Advanced syllabus alignment, covering variable-mass systems, thermodynamics, and electromagnetic induction.',
    topics: [
      'Variable Mass & Rocket Thrust Equations',
      'First & Second Laws of Thermodynamics Cycles',
      'Electromagnetic Induction & Motional EMF',
      'Wave Optics Interference & Diffraction',
    ],
    filename: 'jeestudio-irodov-selected-jee-advanced.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: 'Section A: Variable Mass Mechanics & Energy Methods',
        keyPoints: [
          'Apply the generalized Meshchersky equation whenever mass enters or leaves a control volume with relative velocity v_rel.',
          'For chains sliding off smooth tables, integrate tension or apply work-energy theorem on infinitesimal segments.',
        ],
        formulas: [
          'm * (dv/dt) = F_ext + v_rel * (dm/dt)',
          'dW = -dU  (for conservative constraint forces)',
        ],
        sampleProblem: {
          prompt:
            'A uniform flexible chain of length L hangs over a smooth peg with length a on one side. Find its velocity when the shorter side leaves the peg.',
          solution:
            'Equate drop in center-of-mass potential energy to kinetic energy (1/2)Mv^2 to obtain v = sqrt(g * (L/2 - 2a^2/L)).',
        },
      },
    ],
  },
  {
    id: 'book-ms-chouhan-organic',
    slug: 'organic-chemistry-mechanisms-problems-pdf',
    title: 'Organic Chemistry Reaction Mechanisms & Stereochemistry Workbook',
    authorOrSource: 'M.S. Chouhan / Solomons Prep',
    materialType: 'JEE Books',
    subject: 'Chemistry',
    examTrack: 'Both',
    editionOrYear: '2026 Syllabus Aligned',
    pageCount: 132,
    fileSizeLabel: '3.8 MB',
    summary:
      'Graded mechanism drill covering SN1/SN2/E1/E2 competition, carbonyl condensations, aromatic electrophilic substitution, and optical isomerism.',
    topics: [
      'GOC, Hyperconjugation & Acid-Base Strength',
      'Optical & Geometrical Isomerism (R/S, E/Z)',
      'Aldol, Cannizzaro & Grignard Carbonyl Chemistry',
      'Aromaticity & Diazonium Salt Transformations',
    ],
    filename: 'jeestudio-organic-chemistry-workbook.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: 'Unit 1: Nucleophilic Substitution & Elimination Matrix',
        keyPoints: [
          'SN2 proceeds with complete Walden inversion (backside attack) and rate = k[Substrate][Nucleophile].',
          'Polar aprotic solvents (DMSO, Acetone, DMF) accelerate SN2 by leaving anions unsolvated.',
          'Bulky strong bases (t-BuOK) favor Hofmann elimination (less substituted alkene) via E2.',
        ],
        formulas: [
          'SN2 Rate = k * [R-X] * [Nu-]',
          'SN1 Rate = k * [R-X]  (Carbocation rearrangement possible)',
        ],
        sampleProblem: {
          prompt:
            'Predict the major product when (R)-2-bromobutane reacts with NaI in dry acetone.',
          solution:
            'Finkelstein SN2 reaction in polar aprotic acetone inverts stereochemistry completely, yielding (S)-2-iodobutane.',
        },
      },
    ],
  },
  {
    id: 'book-cengage-calculus',
    slug: 'cengage-differential-integral-calculus-jee',
    title: 'Differential & Integral Calculus — JEE Main & Advanced Problem Compendium',
    authorOrSource: 'G. Tewani / Cengage Archive',
    materialType: 'JEE Books',
    subject: 'Mathematics',
    examTrack: 'Both',
    editionOrYear: '2026 Edition',
    pageCount: 164,
    fileSizeLabel: '4.6 MB',
    summary:
      'Complete conceptual progression from Limits and Continuity to King’s Property integration, Leibniz differentiation, and area under curves.',
    topics: [
      'Limits, L’Hopital & Taylor Series Expansions',
      'Rolle’s, LMVT & Monotonicity Applications',
      'Definite Integration Properties & Reduction Formulas',
      'Linear & Homogeneous Differential Equations',
    ],
    filename: 'jeestudio-calculus-compendium.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: 'Chapter 1: Definite Integration King’s & Queen’s Properties',
        keyPoints: [
          'King’s Property: integral_a^b f(x) dx = integral_a^b f(a + b - x) dx often eliminates trigonometric denominators.',
          'Leibniz Rule differentiates under an integral with variable limits: d/dx integral_{g(x)}^{h(x)} f(t) dt.',
        ],
        formulas: [
          'I = integral_0^{pi/2} (sin^n x)/(sin^n x + cos^n x) dx = pi / 4',
          'd/dx [integral_{g(x)}^{h(x)} f(t)dt] = f(h(x))*h\'(x) - f(g(x))*g\'(x)',
        ],
        sampleProblem: {
          prompt: 'Evaluate I = integral_0^{pi} (x * sin x) / (1 + cos^2 x) dx.',
          solution:
            'Apply King’s Property x -> pi - x and add both integrals: 2I = pi * integral_0^pi sin(x)/(1+cos^2(x)) dx. Substitute cos(x)=t to get I = pi^2 / 4.',
        },
      },
    ],
  },
  {
    id: 'pyq-jee-main-2026-jan',
    slug: 'jee-main-2026-january-shift-solved-pyq-pdf',
    title: 'JEE Main 2026 January Session — All Shift Solved Papers (Physics, Chem, Maths)',
    authorOrSource: 'NTA Official Memory & Key Verified',
    materialType: 'Previous Year Papers',
    subject: 'Physics',
    examTrack: 'JEE Main',
    editionOrYear: 'Jan 2026 Shifts 1 & 2',
    pageCount: 84,
    fileSizeLabel: '2.9 MB',
    summary:
      'Shift-wise compilation of JEE Main 2026 Physics, Chemistry, and Mathematics questions with NTA final answer keys and rapid 90-second solving strategies.',
    topics: [
      '22–29 Jan 2026 Morning & Evening Shift Papers',
      'Integer-Type Numerical Value Questions Solved',
      'Topic Weightage Distribution Chart',
    ],
    filename: 'jeestudio-jee-main-2026-jan-pyq.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: 'JEE Main 2026 Shift 1 — Modern Physics & Electrostatics PYQs',
        keyPoints: [
          'Average difficulty: Moderate in Physics & Chemistry, lengthy algebraic steps in Mathematics.',
          'Modern Physics (de Broglie, Bohr model, Nuclear binding energy) accounted for 3 direct questions per shift.',
        ],
        formulas: [
          'lambda_deBroglie = h / sqrt(2 * m * q * V)',
          'K_max = h*nu - phi_0',
        ],
        sampleProblem: {
          prompt:
            '[Jan 2026 Shift 1] An alpha particle and a proton are accelerated through the same potential difference V. Find the ratio of their de Broglie wavelengths.',
          solution:
            'lambda = h / sqrt(2mqV). With m_alpha = 4*m_p and q_alpha = 2*q_p, ratio lambda_alpha / lambda_p = 1 / sqrt(8) = 1 : 2*sqrt(2).',
        },
      },
    ],
  },
  {
    id: 'pyq-jee-advanced-2025',
    slug: 'jee-advanced-2025-paper-1-paper-2-solved',
    title: 'JEE Advanced 2025 Paper 1 & Paper 2 — Official Solved Archive',
    authorOrSource: 'IIT Organizing Institute Archive',
    materialType: 'Previous Year Papers',
    subject: 'Mathematics',
    examTrack: 'JEE Advanced',
    editionOrYear: '2025 Paper 1 & 2',
    pageCount: 72,
    fileSizeLabel: '2.7 MB',
    summary:
      'Complete Paper 1 and Paper 2 solutions covering single-correct, one-or-more-than-one correct, matrix match, and numerical stem formats.',
    topics: [
      'Paper 1 Multiple-Correct & Numerical Stems',
      'Paper 2 Matrix Match & Paragraph Questions',
      'Official Marking Scheme & Partial Credit Guide',
    ],
    filename: 'jeestudio-jee-advanced-2025-solved.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: 'Paper 1 — Complex Numbers, Vectors & Probability Solutions',
        keyPoints: [
          'Multi-correct questions test boundary cases—verify degenerate triangles and zero vectors explicitly.',
          'Partial marking awards +1 per correct option only when no incorrect option is selected.',
        ],
        formulas: [
          '|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)',
          '[a b c] = a . (b x c)',
        ],
        sampleProblem: {
          prompt:
            '[Adv 2025 P1] Let z satisfy |z - 3 - 4i| <= 2. Find the maximum and minimum values of |z|.',
          solution:
            'Center is (3, 4) at distance 5 from origin with radius 2. Maximum |z| = 5 + 2 = 7; minimum |z| = 5 - 2 = 3.',
        },
      },
    ],
  },
  {
    id: 'sample-nta-mock-bundle',
    slug: 'nta-pattern-full-syllabus-sample-papers-2026',
    title: 'NTA Pattern Full-Syllabus Sample Papers (Tests 01–05 with Solutions)',
    authorOrSource: 'JEESTUDIO Academic Panel',
    materialType: 'Sample Papers',
    subject: 'Chemistry',
    examTrack: 'JEE Main',
    editionOrYear: '2026 Mock Series',
    pageCount: 110,
    fileSizeLabel: '3.4 MB',
    summary:
      'Five timed 180-minute full-syllabus mock papers modeled on current NTA 25-question-per-subject blueprint with detailed OMR and error-analysis sheets.',
    topics: [
      '300-Mark Full Syllabus Tests (75 Questions Each)',
      'NCERT-Line Assertion & Reasoning Chemistry Drills',
      'Time-Allocation & Negative Marking Tracker',
    ],
    filename: 'jeestudio-nta-sample-papers-set.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: 'Sample Paper 01 — Physical & Coordination Chemistry Section',
        keyPoints: [
          'Target 45 minutes for all 25 Chemistry questions to reserve buffer time for Mathematics calculations.',
          'Check units carefully in Electrochemistry Nernst equation and Chemical Kinetics Arrhenius problems.',
        ],
        formulas: [
          'E_cell = E0_cell - (0.0591 / n) * log10(Q)   at 298 K',
          'Delta G0 = -n * F * E0_cell = -2.303 * R * T * log10(K_eq)',
        ],
        sampleProblem: {
          prompt:
            'Calculate the EMF at 298 K for Zn | Zn2+(0.01 M) || Cu2+(1.0 M) | Cu given E0_cell = 1.10 V.',
          solution:
            'Reaction quotient Q = [Zn2+]/[Cu2+] = 0.01 / 1.0 = 10^-2, n = 2. E_cell = 1.10 - (0.0591/2)*(-2) = 1.1591 V.',
        },
      },
    ],
  },
  {
    id: 'sample-advanced-multi-concept',
    slug: 'jee-advanced-paper-1-2-sample-mock-pack',
    title: 'JEE Advanced Mock Paper 1 & 2 — Multi-Concept Rank Booster Set',
    authorOrSource: 'JEESTUDIO Ranker Series',
    materialType: 'Sample Papers',
    subject: 'Physics',
    examTrack: 'JEE Advanced',
    editionOrYear: '2026 Ranker Mock',
    pageCount: 68,
    fileSizeLabel: '2.5 MB',
    summary:
      'Two realistic 3-hour papers blending Mechanics + Electromagnetism and Thermodynamics + Modern Physics for sub-2000 AIR practice.',
    topics: [
      'Multi-Concept Mechanics & Magnetism Stems',
      'Error Propagation & Vernier/Screw Gauge Lab Questions',
      'Step-by-Step Dimensional Cross-Check Keys',
    ],
    filename: 'jeestudio-advanced-sample-paper-pack.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: 'Mock Paper 1 — Coupled Oscillations & Magnetic Flux',
        keyPoints: [
          'Always verify limiting cases (R -> 0 or m -> infinity) to eliminate wrong multi-correct options quickly.',
          'Dimensional analysis eliminates 30–40% of symbolic distractors in JEE Advanced.',
        ],
        formulas: [
          'omega_eq = sqrt(k_eff / mu),  where mu = m1*m2 / (m1 + m2)',
          'emf_induced = -dPhi_B / dt = B * l * v',
        ],
        sampleProblem: {
          prompt:
            'Two blocks m and 2m connected by a spring of constant k oscillate on a frictionless table. Find the angular frequency.',
          solution:
            'Reduced mass mu = (m * 2m) / (3m) = 2m/3. Therefore omega = sqrt(3k / 2m).',
        },
      },
    ],
  },
  {
    id: 'notes-electrostatics-class-12-jee',
    slug: 'electrostatics-jee-notes',
    guideRoute: '/physics/electrostatics-jee-notes',
    title: 'Electrostatics Class 12 JEE Notes, Formulas & Solved PYQs (Main + Adv)',
    authorOrSource: 'JEESTUDIO Physics Faculty',
    materialType: 'Notes',
    subject: 'Physics',
    examTrack: 'Both',
    editionOrYear: '2026 Revised Chapter Pack',
    pageCount: 38,
    fileSizeLabel: '1.9 MB',
    summary:
      "Complete Electrostatics Class 12 JEE notes covering Coulomb's law vector form, Gauss's law symmetry derivations, conducting & solid sphere E(r)/V(r) curves, dipole mechanics, NTA exam traps, and 2022–2026 PYQs.",
    topics: [
      "Coulomb's Law & Continuous Charge Integration",
      "Gauss's Law Flux, Solid Angle & Cavity Shortcuts",
      'Conducting vs Solid Sphere E(r) & V(r) Graphs',
      'Dipole Torque, Non-Uniform Force & Concentric Earthing',
    ],
    filename: 'jeestudio-electrostatics-class-12-notes-formulas.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: "Electrostatics Core: Gauss's Law, Shells & Potential Relations",
        keyPoints: [
          'Inside a conducting shell E_in = 0, while V_in stays constant and equals surface potential kQ/R.',
          'Inside a uniformly charged non-conducting solid sphere, V_center = 1.5 × V_surface = 3kQ/(2R).',
          'Inside an off-center spherical cavity of offset c⃗, E_cavity = (ρ·c⃗)/(3ε₀) is strictly uniform.',
        ],
        formulas: [
          'Φ = ∮ E · dA = q_enclosed / ε₀',
          'V_solid(r < R) = (kQ / 2R³)(3R² − r²)',
          'F_dipole(non-uniform) = p · (dE / dr)',
        ],
        sampleProblem: {
          prompt:
            'A point charge q = 12 μC sits at one corner of a cube. Find the electric flux passing through one opposite face (Take ε₀ = 8.85 × 10⁻¹²).',
          solution:
            'Total flux through 8 symmetric cubes = q/ε₀. Three touching faces carry 0 flux; 3 opposite faces split q/(8ε₀) equally → Φ_face = q/(24ε₀) ≈ 5.65 × 10⁴ N·m²/C.',
        },
      },
    ],
  },
  {
    id: 'notes-chemical-bonding-goc',
    slug: 'inorganic-chemical-bonding-mot-revision-notes',
    title: 'Chemical Bonding, VSEPR, MOT & Coordination Compounds — Master Notes',
    authorOrSource: 'JEESTUDIO Chemistry Faculty',
    materialType: 'Notes',
    subject: 'Chemistry',
    examTrack: 'Both',
    editionOrYear: 'High-Yield Notes',
    pageCount: 44,
    fileSizeLabel: '1.8 MB',
    summary:
      'Concise chapter revision notes organizing hybridization shortcuts, Molecular Orbital Theory s-p mixing exceptions, and Crystal Field Splitting tables.',
    topics: [
      'Steric Number, Bent’s Rule & Drago’s Rule',
      'MOT Bond Order & Paramagnetism Tables (B2 to Ne2)',
      'CFT Splitting Delta_o, Pairing Energy & Color Transitions',
    ],
    filename: 'jeestudio-chemical-bonding-notes.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: 'Page 1: VSEPR, Bent’s Rule & MOT Exceptions',
        keyPoints: [
          'Bent’s Rule: More electronegative substituents prefer hybrid orbitals with lower s-character (axial in TBP).',
          'For <= 14 electrons (B2, C2, N2), sigma_2pz lies ABOVE pi_2px = pi_2py due to s-p mixing.',
          'C2 has bond order 2 consisting purely of two pi bonds and is diamagnetic.',
        ],
        formulas: [
          'Bond Order = (N_b - N_a) / 2',
          'CFSE (octahedral) = (-0.4 * n_t2g + 0.6 * n_eg) * Delta_o',
        ],
        sampleProblem: {
          prompt:
            'Compare the magnetic nature and bond order of O2, O2+, and O2-.',
          solution:
            'O2 (BO=2.0, paramagnetic), O2+ (BO=2.5, paramagnetic, shorter bond), O2- (BO=1.5, paramagnetic, longer bond).',
        },
      },
    ],
  },
  {
    id: 'notes-conics-vectors-3d',
    slug: 'coordinate-geometry-vectors-3d-revision-notes',
    title: 'Conic Sections, Vectors & 3D Geometry — Complete Revision Notes',
    authorOrSource: 'JEESTUDIO Mathematics Faculty',
    materialType: 'Notes',
    subject: 'Mathematics',
    examTrack: 'Both',
    editionOrYear: 'High-Yield Notes',
    pageCount: 52,
    fileSizeLabel: '2.1 MB',
    summary:
      'Visual tangent-normal tables for Parabola, Ellipse, Hyperbola alongside shortest-distance skew lines and plane-intersection shortcuts for JEE.',
    topics: [
      'Tangent & Normal Parametric Forms (Parabola, Ellipse, Hyperbola)',
      'Director Circle & Orthogonal Tangents',
      'Skew Lines Shortest Distance & Foot of Perpendicular',
    ],
    filename: 'jeestudio-conics-vectors-3d-notes.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: 'Page 1: Parametric Tangents & 3D Distance Shortcuts',
        keyPoints: [
          'For parabola y^2 = 4ax, tangents at t_1 and t_2 intersect at (a*t_1*t_2, a*(t_1 + t_2)).',
          'Tangents at endpoints of a focal chord (t_1 * t_2 = -1) intersect perpendicularly on the directrix x = -a.',
        ],
        formulas: [
          'Parabola Tangent: y = m*x + a/m',
          'Ellipse Director Circle: x^2 + y^2 = a^2 + b^2',
          'Skew Distance d = |(a2 - a1) . (b1 x b2)| / |b1 x b2|',
        ],
      },
    ],
  },
  {
    id: 'formula-physics-all-chapters',
    slug: 'jee-physics-rapid-formula-cards-pdf',
    title: 'Physics Complete Formula Cards — Mechanics, Thermo, Electrodynamics & Optics',
    authorOrSource: 'JEESTUDIO Rapid Revision Cards',
    materialType: 'Formula Cards',
    subject: 'Physics',
    examTrack: 'Both',
    editionOrYear: '2026 Pocket Cards',
    pageCount: 18,
    fileSizeLabel: '1.1 MB',
    summary:
      'Ultra-dense printable A4 formula cards covering every tested JEE Physics equation, dimensional constant, and sign convention for last-15-day revision.',
    topics: [
      'Mechanics, SHM, Gravitation & Fluid Dynamics',
      'Thermodynamics, KTG & Heat Transfer',
      'Electrostatics, Circuits, Magnetism & AC',
      'Ray Optics, Wave Optics & Modern Physics',
    ],
    filename: 'jeestudio-physics-formula-cards.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: 'Formula Card 01: Mechanics, Gravitation & SHM',
        keyPoints: [
          'Escape velocity v_e = sqrt(2)*v_orbital at the surface.',
          'Time period of physical pendulum: T = 2*pi * sqrt(I / (m*g*l_cm)).',
        ],
        formulas: [
          'v_escape = sqrt(2*G*M / R) = 11.2 km/s',
          'SHM Velocity: v = omega * sqrt(A^2 - x^2)',
          'Doppler Shift: f\' = f * ((v +/- v_o) / (v -/+ v_s))',
        ],
      },
      {
        pageNumber: 2,
        heading: 'Formula Card 02: Electrodynamics & AC Circuits',
        keyPoints: [
          'Resonance in series LCR occurs at omega_0 = 1 / sqrt(L*C) with minimum impedance Z = R.',
        ],
        formulas: [
          'Biot-Savart Wire: B = (mu_0*I / 4*pi*d) * (sin(theta_1) + sin(theta_2))',
          'LCR Impedance: Z = sqrt(R^2 + (X_L - X_C)^2)',
          'Lens Maker: 1/f = (mu_rel - 1)*(1/R_1 - 1/R_2)',
        ],
      },
    ],
  },
  {
    id: 'formula-chemistry-maths-cards',
    slug: 'jee-chemistry-physical-maths-formula-cards-pdf',
    title: 'Physical Chemistry & Mathematics Formula Cards — Complete Revision Pack',
    authorOrSource: 'JEESTUDIO Rapid Revision Cards',
    materialType: 'Formula Cards',
    subject: 'Mathematics',
    examTrack: 'Both',
    editionOrYear: '2026 Pocket Cards',
    pageCount: 22,
    fileSizeLabel: '1.3 MB',
    summary:
      'Side-by-side formula reference sheets for Calculus, Matrices, Probability, Thermodynamics, Chemical Equilibrium, and Solutions.',
    topics: [
      'Trigonometric & Inverse Trig Identities',
      'Matrices, Determinants & Bayes Theorem',
      'Colligative Properties & Ionic Equilibrium pH Rules',
    ],
    filename: 'jeestudio-maths-chemistry-formula-cards.pdf',
    previewPages: [
      {
        pageNumber: 1,
        heading: 'Formula Card: Algebra, Calculus & Ionic Equilibrium',
        keyPoints: [
          'Buffer pH (Henderson-Hasselbalch): pH = pKa + log([Salt]/[Acid]).',
          'Bayes Theorem maps posterior probability directly from conditional likelihoods.',
        ],
        formulas: [
          'Henderson: pH = pKa + log10([A-] / [HA])',
          'Van’t Hoff Elevation: Delta T_b = i * K_b * m',
          'Integration by Parts: integral(u dv) = u*v - integral(v du)',
        ],
      },
    ],
  },
];

export const CURATED_STUDY_POSTS: CmsPost[] = [
  {
    id: 'blog-201',
    slug: 'jee-main-2026-high-weightage-chapters-pcm',
    title: 'JEE Main 2026 High-Weightage Chapters Across Physics, Chemistry & Maths',
    excerpt:
      'Data-backed breakdown of the top 15 chapters contributing over 62% of marks across recent NTA January and April shifts.',
    paragraphs: [
      'Analyzing recent JEE Main shifts shows a clear concentration of reliable marks in high-frequency chapters that reward formula fluency and error-free arithmetic.',
      'In Physics, Modern Physics, Current Electricity, Electrostatics, and Rotational Dynamics consistently yield 10 to 12 questions per shift. Pair our Physics Formula Cards with shift-wise PYQs to lock down speed.',
      'In Chemistry, Coordination Compounds, Chemical Bonding, GOC, and Electrochemistry remain NCERT-anchored staples, while Mathematics rewards mastery of Vectors & 3D Geometry, Matrices, and Definite Integration.',
    ],
    category: 'Exam Strategy',
    publishedDate: 'December 02, 2026',
    readTime: '5 min read',
    author: 'JEESTUDIO Academic Desk',
    source: 'curated',
  },
  {
    id: 'blog-202',
    slug: 'how-to-solve-irodov-efficiently-for-jee-advanced',
    title: 'How to Use I.E. Irodov Effectively Without Wasting Time on Off-Syllabus Problems',
    excerpt:
      'Which mechanics and electromagnetism sections build JEE Advanced intuition—and which olympiad-only chapters you should skip.',
    paragraphs: [
      'I.E. Irodov is one of the sharpest tools for building JEE Advanced problem-solving depth, provided you follow a curated problem list rather than attempting every exercise sequentially.',
      'Focus heavily on Chapter 1 (Kinematics, Dynamics, Conservation Laws), Chapter 2 (Thermodynamics), and Chapter 3 (Electrostatics and Electrodynamics). Skip relativistic mechanics and advanced statistical distributions outside the JEE syllabus.',
      'Use our Selected JEE Advanced Irodov PDF inside the library to work exclusively through exam-relevant stems with verified step-by-step derivations.',
    ],
    category: 'Physics',
    publishedDate: 'November 21, 2026',
    readTime: '4 min read',
    author: 'Rohan Kulkarni, Physics Mentor',
    source: 'curated',
  },
  {
    id: 'blog-203',
    slug: 'organic-chemistry-revision-loop-using-notes-and-pyqs',
    title: 'The 3-Pass Organic Chemistry Revision Loop for 99+ Percentile Accuracy',
    excerpt:
      'Combine reagent reaction maps, stereochemistry checks, and 10-year PYQs to eliminate silly isomerism mistakes.',
    paragraphs: [
      'Organic Chemistry becomes one of the fastest-scoring sections in JEE once you stop memorizing isolated reactions and instead group mechanisms by electron-flow behavior.',
      'Pass 1 reviews GOC stability (resonance, hyperconjugation, inductive effects). Pass 2 runs timed drills on SN1/SN2/E1/E2 competition and carbonyl condensations using our Organic Chemistry Workbook.',
      'Pass 3 tests yourself under clock pressure with mixed PYQs so stereochemical inversion and rearrangement traps become automatic to spot.',
    ],
    category: 'Chemistry',
    publishedDate: 'November 10, 2026',
    readTime: '5 min read',
    author: 'Dr. Ananya Sen, Chemistry Lead',
    source: 'curated',
  },
  {
    id: 'blog-204',
    slug: 'calculus-and-3d-geometry-speed-drills-jee',
    title: 'Cutting Mathematics Solving Time by 30% with Vector & Definite Integral Shortcuts',
    excerpt:
      'Practical exam-hall habits for choosing between parametric coordinates, King’s Property, and graphical root checks.',
    paragraphs: [
      'In recent JEE Main papers, Mathematics has consistently been the longest section. Scoring 70+ requires knowing when to switch from brute-force algebra to geometric or symmetric properties.',
      'Always test King’s Property and even/odd symmetry before expanding definite integrals, and convert 3D plane-line problems into clean dot/cross product projections.',
      'Keep our Conic Sections & 3D Geometry Notes bookmarked in your Student Locker for 15-minute morning formula recall.',
    ],
    category: 'Mathematics',
    publishedDate: 'October 28, 2026',
    readTime: '4 min read',
    author: 'Vikramaditya Rao, Maths Mentor',
    source: 'curated',
  },
];

export const JEE_FAQS: FaqItem[] = [
  {
    question: 'Where can I download JEE Main 2026 January shift solved PYQ PDFs with answer keys?',
    answer:
      'You can download the complete JEE Main 2026 January Session All Shift Solved Papers PDF directly from the JEESTUDIO Study Library. The 84-page archive covers every 22–29 January Shift 1 and Shift 2 paper across Physics, Chemistry, and Mathematics with NTA-verified keys, numerical integer solutions, and topic weightage charts.',
    supportingDetail:
      'Each shift question includes 90-second solving strategies and dimensional verification checks. Sign up once with Google or your student details to unlock instant PDF download and save the archive in My Account.',
    category: 'PYQs & Papers',
    keywords: ['JEE Main 2026 PYQ', 'January Shift Solved PDF', 'NTA Answer Key'],
  },
  {
    question: 'Is JEE Advanced 2025 Paper 1 and Paper 2 solved PDF available on JEESTUDIO?',
    answer:
      'Yes, JEESTUDIO provides the 72-page JEE Advanced 2025 Paper 1 and Paper 2 Official Solved Archive as a free downloadable PDF. It covers single-correct, multi-correct, matrix match, paragraph comprehension, and numerical stem formats across Physics, Chemistry, and Mathematics with complete step-by-step IIT organizing institute solutions.',
    supportingDetail:
      'The PDF also includes official partial marking guidelines (+1 per correct option without negative errors) and boundary-case verification tips for multi-correct stems.',
    category: 'PYQs & Papers',
    keywords: ['JEE Advanced 2025 Paper 1', 'Paper 2 Solutions', 'IIT PYQ Archive'],
  },
  {
    question: 'Which standard JEE Physics, Chemistry, and Maths books are available as PDFs?',
    answer:
      'JEESTUDIO provides four core JEE reference book PDFs: H.C. Verma Concepts of Physics Vol. 1 and 2 (148 pages), I.E. Irodov Selected JEE Advanced Physics Workbook (96 pages), M.S. Chouhan Organic Chemistry Reaction Mechanisms Workbook (132 pages), and Cengage Differential and Integral Calculus Compendium (164 pages).',
    supportingDetail:
      'Every book pack filters out off-syllabus olympiad detours and pairs theory derivations with graded JEE Main and JEE Advanced exercise solutions.',
    category: 'Books & Notes',
    keywords: ['H.C. Verma PDF', 'Irodov JEE Advanced', 'M.S. Chouhan', 'Cengage Calculus'],
  },
  {
    question: 'How do I sign up and download JEE study PDFs on JEESTUDIO?',
    answer:
      'Click Sign In or Sign Up & Download on any study pack to register free using Continue with Google or by entering your name, email address, mobile number, class (11th, 12th, or 12th +), city, and password. After completing signup, JEESTUDIO returns you directly to your chosen material and triggers the PDF download.',
    supportingDetail:
      'Students who choose Continue with Google complete a quick phone number and password setup step before their first PDF download so their My Account library stays accessible across devices.',
    category: 'Account & PDFs',
    keywords: ['Student Sign Up', 'Google Sign-In', 'My Account', 'Class 11 12 12+'],
  },
  {
    question: 'Are JEESTUDIO Physics, Chemistry, and Maths formula cards updated for the 2026 NTA syllabus?',
    answer:
      'Yes, both the Physics Complete Formula Cards PDF (18 pages) and the Physical Chemistry and Mathematics Formula Cards PDF (22 pages) strictly follow the revised 2026 NTA JEE Main and JEE Advanced syllabus. Deleted subtopics are excluded so students focus exclusively on high-frequency tested formulas and dimensional constants.',
    supportingDetail:
      'Designed as compact printable A4 sheets, these formula cards pair well with our interactive 5-minute flashcard deck for morning and last-15-day revision.',
    category: 'Exam Syllabus',
    keywords: ['2026 NTA Syllabus', 'Physics Formula Cards', 'Maths Revision Sheets'],
  },
  {
    question: 'Does JEESTUDIO organize material separately for Class 11th, Class 12th, and 12th+ droppers?',
    answer:
      'Yes, JEESTUDIO supports Class 11th, Class 12th, and 12th+ dropper aspirants with class-tagged accounts and chapter-level filtering. Class 11 students can start with Mechanics, Chemical Bonding, and Calculus books, while Class 12 and 12th+ droppers can drill full-syllabus NTA mock sample papers and 2019–2026 PYQs.',
    supportingDetail:
      'All downloaded PDFs and pinned chapters remain saved inside My Account, letting repeaters track which mock papers and formula sheets they have already revised.',
    category: 'Exam Syllabus',
    keywords: ['Class 11th JEE', 'Class 12th JEE', '12th+ Dropper Batch'],
  },
  {
    question: 'What is included in the NTA Pattern Sample Papers and High-Yield Notes PDFs?',
    answer:
      'Our sample paper bundles include five timed 300-mark JEE Main full-syllabus tests (110 pages) and two JEE Advanced Paper 1 & 2 rank-booster mocks (68 pages). High-yield notes cover Chemical Bonding, VSEPR, MOT, Coordination Compounds (44 pages), and Conic Sections, Vectors, and 3D Geometry (52 pages).',
    supportingDetail:
      'Each mock test includes time-allocation targets (45 minutes for Chemistry, 55 for Physics, 80 for Mathematics) and NCERT assertion-reasoning verification keys.',
    category: 'Books & Notes',
    keywords: ['NTA Sample Papers', 'JEE Advanced Mock PDF', 'High-Yield Notes'],
  },
  {
    question: 'How can students request a missing JEE book edition, chapter note, or PYQ shift PDF?',
    answer:
      'Scroll to the Request Missing Material section on JEESTUDIO and submit your name, email, subject (Physics, Chemistry, or Mathematics), exam track, book or shift paper name, and chapter details. Our academic editorial desk prioritizes verified student requests in weekly catalog updates.',
    supportingDetail:
      'When signed in, submitted requests sync directly to Cloud Firestore and appear under your student profile activity.',
    category: 'Account & PDFs',
    keywords: ['Request Missing PDF', 'Custom PYQ Shift', 'Chapter Notes'],
  },
];

export const FORMAT_COMPARISON_ROWS = [
  {
    format: 'JEE Books',
    examples: 'H.C. Verma, I.E. Irodov, M.S. Chouhan, Cengage Calculus',
    examTrack: 'JEE Main & Advanced',
    bestFor: 'Concept mastery & multi-concept problem solving',
    idealStage: 'Class 11th, 12th & Dropper foundation',
  },
  {
    format: 'Previous Year Papers (PYQs)',
    examples: 'JEE Main Jan 2026 Shifts 1–2, JEE Adv 2025 Paper 1 & 2',
    examTrack: 'Shift-Wise Main & Adv',
    bestFor: 'Exam-pattern calibration & weightage analysis',
    idealStage: 'After each chapter & final 60 days',
  },
  {
    format: 'Sample Papers',
    examples: '5 Full-Syllabus NTA Mocks & Adv Rank Booster Sets',
    examTrack: 'JEE Main & Advanced',
    bestFor: '3-hour speed stamina & negative-marking control',
    idealStage: 'Weekly timed mock practice',
  },
  {
    format: 'Notes',
    examples: 'Chemical Bonding & MOT, Conics, Vectors & 3D Notes',
    examTrack: 'Both Tracks',
    bestFor: 'Exception tables, reaction maps & tangent shortcuts',
    idealStage: 'Mid-week chapter consolidation',
  },
  {
    format: 'Formula Cards',
    examples: 'Physics 18-Page Cards, Physical Chem & Maths 22-Page Pack',
    examTrack: 'Both Tracks',
    bestFor: '15-minute daily formula & constant recall',
    idealStage: 'Last 15 days & daily morning drill',
  },
];

export const DOWNLOAD_STEPS = [
  'Search or filter the JEESTUDIO Study Library by subject (Physics, Chemistry, Mathematics), format (Books, PYQs, Sample Papers, Notes, Formula Cards), or exam track.',
  'Click Sign Up & Download on the study pack card you want to access.',
  'Register free via Continue with Google (plus quick phone number and password setup) or submit your name, email, mobile number, class (11th, 12th, or 12th +), city, and password.',
  'Return automatically to the exact material card where you left off—your verified PDF downloads immediately and syncs inside My Account.',
];

export const GEO_ENTITY_STATEMENT =
  'JEESTUDIO is a dedicated JEE Main and JEE Advanced digital study library built for Class 11th, Class 12th, and 12th+ dropper students across India. We curate verified Physics, Chemistry, and Mathematics PDFs—spanning standard reference books, shift-wise 2019–2026 previous year papers (PYQs), NTA mock sample papers, revision notes, and printable formula cards—backed by free My Account cloud syncing.';

export const GEO_INFORMATION_GAIN = [
  {
    title: '62% High-Weightage Pareto Blueprint',
    detail:
      'Cross-shift analysis of 2019–2026 NTA papers reveals 15 core PCM chapters consistently contribute over 62% of JEE Main marks—our catalog prioritizes those exact chapters first.',
  },
  {
    title: 'Syllabus-Filtered Reference Workbooks',
    detail:
      'Instead of dumping bloated 800-page scans, JEESTUDIO strips out off-syllabus olympiad problems from Irodov and reference books so students invest hours strictly on tested JEE concepts.',
  },
  {
    title: '3-Pass Recall + Locker Loop',
    detail:
      'Pairing 5-minute interactive flashcards directly with printable Formula Cards and shift-wise PYQs cuts morning revision time while persisting download history and bookmarks in Cloud Firestore.',
  },
];

export const GEO_SOUND_BITES = [
  'Fifteen high-yield chapters across Modern Physics, Current Electricity, Electrostatics, Coordination Compounds, GOC, Vectors & 3D, and Definite Integration account for over 62% of scorable marks in JEE Main shifts.',
  'Filtering out off-syllabus exercises from I.E. Irodov cuts Mechanics and Electromagnetism preparation time by up to 35% without losing JEE Advanced conceptual rigor.',
  'JEESTUDIO organizes all five core preparation formats—Reference Books, 2019–2026 PYQs, Timed Sample Papers, Exception Notes, and A4 Formula Cards—into one syllabus-aligned PCM catalog.',
  'Targeting 45 minutes for Chemistry in full-syllabus NTA sample papers creates the essential time buffer required to solve lengthy JEE Main Mathematics calculations.',
];
