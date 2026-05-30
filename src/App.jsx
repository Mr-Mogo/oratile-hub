
const stemVault = [
  {
    id: "g12-mechanics",
    grade: "Grade 12 CAPS / IEB",
    subject: "Physics: Pillar 1",
    title: "Foundational Mechanics Masterclass",
    description: "Deep dive operational framework for Vertical Projectile Motion and Momentum with fully mapped step-by-step exam mechanics.",
    content: {
      section1: {
        title: "1. Formula Vault & Operational Laws",
        rules: [
          "Equations of Motion: vf = vi + aΔt | vf² = vi² + 2aΔy | Δy = viΔt + ½aΔt²",
          "Momentum & Impulse: p = mv | FnetΔt = Δp | Σp_before = Σp_after",
          "Sign Convention Protocol: Set UP as positive (+) explicitly. Therefore, acceleration due to gravity (g) is strictly -9.8 m/s² for the entire calculation."
        ]
      },
      section2: {
        title: "2. Worked Exam Application (Vertical Projectile Motion) — [7 Marks]",
        rules: [
          "Problem Statement: A ball is thrown vertically upwards from the top of a 50m building with an initial velocity of 10 m/s. Calculate the velocity of the ball right before it hits the ground.",
          "Step 1 [Identify Knowns]: vi = +10 m/s (Upward) | a = -9.8 m/s² | Δy = -50 m (Downward displacement relative to launch point) | vf = ?",
          "Step 2 [Formula Selection]: Choose vf² = vi² + 2aΔy to eliminate time from the baseline configuration. [1 Mark]",
          "Step 3 [Substitution]: vf² = (10)² + 2(-9.8)(-50) [1 Mark]",
          "Step 4 [Algebraic Execution]: vf² = 100 + 980 ==> vf² = 1080 ==> vf = √1080 [1 Mark]",
          "Step 5 [Final Value & Vector]: vf = -32.86 m/s ==> Magnitude = 32.86 m/s downwards. [1 Mark]"
        ]
      }
    }
  },
  {
    id: "g12-waves",
    grade: "Grade 12 CAPS / IEB",
    subject: "Physics: Pillar 2",
    title: "Waves, Sound & The Doppler Effect",
    description: "Core algebraic parsing for relative wave frequencies during source/listener motion vectors.",
    content: {
      section1: {
        title: "1. Formula Vault & Operational Laws",
        rules: [
          "Doppler Equation: f_L = ((v ± v_L) / (v ± v_S)) * f_S",
          "v = speed of sound in air (typically 340 m/s or 343 m/s as stated in your data sheet).",
          "Sign Matrix Rule: Listener moving TOWARDS source = +v_L | Source moving TOWARDS listener = -v_S (Denom decreases to increase output frequency)."
        ]
      },
      section2: {
        title: "2. Worked Exam Application (Emergency Vehicle) — [5 Marks]",
        rules: [
          "Problem Statement: An ambulance emitting a siren at 450 Hz approaches a stationary observer at a constant speed of 30 m/s. Take speed of sound as 340 m/s. Calculate the frequency detected by the observer.",
          "Step 1 [Identify Knowns]: f_S = 450 Hz | v = 340 m/s | v_S = 30 m/s (approaching) | v_L = 0 m/s (stationary)",
          "Step 2 [Formula]: f_L = (v / (v - v_S)) * f_S [1 Mark]",
          "Step 3 [Substitution]: f_L = (340 / (340 - 30)) * 450 [1 Mark]",
          "Step 4 [Execution]: f_L = (340 / 310) * 450 ==> f_L = 1.09677 * 450 [1 Mark]",
          "Step 5 [Final Value]: f_L = 493.55 Hz [1 Mark]"
        ]
      }
    }
  },
  {
    id: "g12-electromagnetism",
    grade: "Grade 12 CAPS / IEB",
    subject: "Physics: Pillar 3",
    title: "Electromagnetism & Electrodynamics Engine",
    description: "Advanced operational parameters for alternating current (AC) fields, generators, motors, and Root-Mean-Square (RMS) metrics.",
    content: {
      section1: {
        title: "1. Formula Vault & Operational Laws",
        rules: [
          "Ohm's & Power Law: V = IR | P = VI | P = I²R | P = V²/R",
          "RMS Alternating Currents: I_rms = I_max / √2 | V_rms = V_max / √2",
          "Average Power Output: P_avg = V_rms * I_rms | P_avg = I_rms² * R",
          "Lenz's Law & Faraday's Law: Induced EMF is directly proportional to the rate of change of magnetic flux linking the circuit."
        ]
      },
      section2: {
        title: "2. Worked Exam Application (AC Generator Logic) — [5 Marks]",
        rules: [
          "Problem Statement: An alternating current generator delivers a maximum voltage output (V_max) of 311V to a heating element with a resistance of 40Ω. Calculate the average power dissipated.",
          "Step 1 [Identify Knowns]: V_max = 311 V | R = 40 Ω",
          "Step 2 [RMS Calculation]: V_rms = V_max / √2 = 311 / 1.4142 = 219.91 V [1 Mark]",
          "Step 3 [Power Formula selection]: P_avg = (V_rms)² / R [1 Mark]",
          "Step 4 [Substitution]: P_avg = (219.91)² / 40 [1 Mark]",
          "Step 5 [Final Value]: P_avg = 1209.01 Watts (W). [1 Mark]"
        ]
      }
    }
  },
  {
    id: "g12-modern-physics",
    grade: "Grade 12 CAPS / IEB",
    subject: "Physics: Pillar 4",
    title: "Modern Physics & Quantum Phenomenon",
    description: "Analytical mapping of the Photoelectric Effect, work function dynamics, and atomic line emission spectrum transitions.",
    content: {
      section1: {
        title: "1. Formula Vault & Operational Laws",
        rules: [
          "Photon Energy: E = hf | E = hc / λ (where h = Planck's constant 6.63 x 10^-34 J·s).",
          "Photoelectric Equation: E = W_0 + E_kmax ==> hf = hf_0 + ½m(v_max)个人",
          "W_0 is the work function of the metal surface (minimum energy required to eject an electron). f_0 is the threshold frequency."
        ]
      },
      section2: {
        title: "2. Worked Exam Application (Photoelectric Emission) — [6 Marks]",
        rules: [
          "Problem Statement: Light with a frequency of 7.5 x 10^14 Hz is shone onto a cesium metal plate. If the work function of cesium is 3.0 x 10^-19 J, calculate the maximum kinetic energy of the ejected photoelectrons.",
          "Step 1 [Identify Knowns]: f = 7.5 x 10^14 Hz | W_0 = 3.0 x 10^-19 J | h = 6.63 x 10^-34 J·s",
          "Step 2 [Calculate Total Photon Energy]: E = hf = (6.63 x 10^-34)(7.5 x 10^14) = 4.9725 x 10^-19 J [1 Mark]",
          "Step 3 [Photoelectric Formula]: E = W_0 + E_kmax [1 Mark]",
          "Step 4 [Substitution]: 4.9725 x 10^-19 = (3.0 x 10^-19) + E_kmax [1 Mark]",
          "Step 5 [Execution]: E_kmax = 4.9725 x 10^-19 - 3.0 x 10^-19 [1 Mark]",
          "Step 6 [Final Value]: E_kmax = 1.97 x 10^-19 Joules (J). [1 Mark]"
        ]
      }
    }
  }
];