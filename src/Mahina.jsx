import { useState, useEffect } from "react";

const PHASE_DATA = {
  menstrual: {
    name: "Menstrual Phase",
    hawaiian: "Ka Wā Hoʻomaha",
    subtitle: "The Time of Rest",
    days: "Days 1–5",
    moonPhase: "🌑 New Moon Energy",
    color: "#8B2252",
    gradient: "linear-gradient(135deg, #5C1A3A 0%, #8B2252 40%, #A0436E 100%)",
    bgSoft: "rgba(139, 34, 82, 0.08)",
    worldNames: [
      { language: "Swahili", name: "Wakati wa Kupumzika", meaning: "Time of Rest" },
      { language: "Yoruba", name: "Àkókò Ìsinmi", meaning: "Time of Rest" },
      { language: "Japanese", name: "休息の時", meaning: "Toki of Rest" },
      { language: "Sanskrit", name: "विश्रान्तिकालः", meaning: "Vishrāntikālaḥ" },
      { language: "Portuguese", name: "Tempo de Descanso", meaning: "Time of Rest" },
      { language: "Arabic", name: "وقت الراحة", meaning: "Waqt al-Rāḥa" },
    ],
    affirmation: [
      "I honor my body's need to rest and release.",
      "I am whole, even in stillness.",
      "My blood is sacred. My rest is sacred.",
      "I surrender to the wisdom of slowing down.",
      "I am held by the earth beneath me."
    ],
    bodyWisdom: "Your body is shedding the uterine lining — this is a powerful act of release. Hormone levels (estrogen & progesterone) are at their lowest. Your energy naturally turns inward. You may feel more introspective, tired, or emotionally tender. This is not weakness — it is your body asking you to honor the cycle of death and rebirth that lives within you. Your immune system may be slightly suppressed, so extra nourishment and warmth are medicine right now.",
    nutrition: {
      focus: "Warm, nourishing, iron-rich foods to replenish what's being lost",
      foods: [
        "Dark leafy greens (spinach, kale) for iron & magnesium",
        "Beets & root vegetables for grounding energy",
        "Bone broth or miso soup for warmth & minerals",
        "Dark chocolate (70%+) for magnesium & comfort",
        "Warming spices: ginger, turmeric, cinnamon",
        "Red meat or lentils for iron replenishment",
        "Herbal teas: raspberry leaf, chamomile, ginger"
      ],
      avoid: "Cold, raw foods and excess caffeine — your body craves warmth and gentle nourishment right now."
    },
    exercise: {
      energy: "Low — honor this",
      activities: [
        { name: "Gentle Yoga", type: "yoga", desc: "Restorative poses, hip openers, supine twists. Think yin yoga — long holds, bolsters, softness.", duration: "20-30 min" },
        { name: "Slow Dance Flow", type: "dance", desc: "Freeform, intuitive movement. Close your eyes. Let your body sway. No structure needed — just feeling.", duration: "15-20 min" },
        { name: "Gentle Capoeira Ginga", type: "capoeira", desc: "Just the ginga — the foundational sway. Low intensity, meditative. Feel the rhythm without force.", duration: "10-15 min" },
        { name: "Walking in Nature", type: "general", desc: "Slow, mindful walks. Barefoot on grass if possible. Connect to the earth.", duration: "20-30 min" }
      ],
      avoid: "High-intensity training — your body is in its lowest energy state. This is not laziness, it's intelligence."
    }
  },
  follicular: {
    name: "Follicular Phase",
    hawaiian: "Ka Wā Ulu",
    subtitle: "The Time of Growth",
    days: "Days 6–12",
    moonPhase: "🌒 Waxing Crescent Energy",
    color: "#D4726A",
    gradient: "linear-gradient(135deg, #C25B6E 0%, #D4726A 40%, #E8967A 100%)",
    bgSoft: "rgba(212, 114, 106, 0.08)",
    worldNames: [
      { language: "Swahili", name: "Wakati wa Kukua", meaning: "Time of Growing" },
      { language: "Yoruba", name: "Àkókò Ìdàgbàsókè", meaning: "Time of Growth" },
      { language: "Japanese", name: "成長の時", meaning: "Toki of Growth" },
      { language: "Sanskrit", name: "वृद्धिकालः", meaning: "Vṛddhikālaḥ" },
      { language: "Portuguese", name: "Tempo de Florescer", meaning: "Time of Flourishing" },
      { language: "Arabic", name: "وقت النمو", meaning: "Waqt al-Numuw" },
    ],
    affirmation: [
      "I am rising. New energy blooms within me.",
      "I welcome creativity and fresh beginnings.",
      "My body is building something beautiful.",
      "I trust the unfolding of my own becoming.",
      "I plant seeds of intention with love."
    ],
    bodyWisdom: "Estrogen is rising and your body is preparing a new egg for ovulation. You may notice increased energy, sharper thinking, and a desire to start new things. Your skin may glow more. You might feel more social and optimistic. This is your inner spring — a time of possibility and planting seeds. Your metabolism is slightly slower, so you may need less food but more nutrient density. Lean into the creative surge.",
    nutrition: {
      focus: "Light, vibrant, nutrient-dense foods that support rising estrogen",
      foods: [
        "Fresh salads with sprouted seeds & avocado",
        "Citrus fruits & berries for vitamin C",
        "Fermented foods (kimchi, sauerkraut) for gut health",
        "Lean proteins: chicken, fish, eggs",
        "Flaxseeds to support healthy estrogen metabolism",
        "Vibrant vegetables: peppers, carrots, zucchini",
        "Green tea for gentle energy & antioxidants"
      ],
      avoid: "Heavy, overly processed foods — your body wants lightness and vitality right now."
    },
    exercise: {
      energy: "Rising — explore & play!",
      activities: [
        { name: "Dynamic Yoga Flow", type: "yoga", desc: "Vinyasa flow, sun salutations, warrior sequences. Build heat and confidence. Try new poses!", duration: "30-45 min" },
        { name: "Capoeira Training", type: "capoeira", desc: "Perfect time for learning new sequences, au (cartwheels), meia lua. Your coordination peaks. Play in the roda!", duration: "45-60 min" },
        { name: "Dance Cardio", type: "dance", desc: "High-energy dance — samba, afro-dance, or any style that lights you up. Express your rising joy.", duration: "30-40 min" },
        { name: "HIIT (Moderate)", type: "hiit", desc: "Introduce HIIT now — 30s work / 30s rest. Squat jumps, mountain climbers, burpees. Build strength for longevity.", duration: "20-25 min" }
      ],
      avoid: "Nothing! This is your time to explore. But listen to your body — build gradually."
    }
  },
  ovulatory: {
    name: "Ovulatory Phase",
    hawaiian: "Ka Wā Pua",
    subtitle: "The Time of Blooming",
    days: "Days 13–16",
    moonPhase: "🌕 Full Moon Energy",
    color: "#E8A87C",
    gradient: "linear-gradient(135deg, #D4886A 0%, #E8A87C 40%, #F2C49B 100%)",
    bgSoft: "rgba(232, 168, 124, 0.08)",
    worldNames: [
      { language: "Swahili", name: "Wakati wa Kuchanua", meaning: "Time of Blooming" },
      { language: "Yoruba", name: "Àkókò Ìtànṣán", meaning: "Time of Radiance" },
      { language: "Japanese", name: "開花の時", meaning: "Toki of Blooming" },
      { language: "Sanskrit", name: "पुष्पकालः", meaning: "Puṣpakālaḥ" },
      { language: "Portuguese", name: "Tempo de Brilhar", meaning: "Time of Shining" },
      { language: "Arabic", name: "وقت التفتّح", meaning: "Waqt al-Tafattuḥ" },
    ],
    affirmation: [
      "I am magnetic. I radiate from within.",
      "My body is a temple of creation and power.",
      "I shine my fullest light without apology.",
      "I am at the peak of my beautiful cycle.",
      "I celebrate the goddess energy within me."
    ],
    bodyWisdom: "Estrogen peaks and luteinizing hormone surges to release the egg. This is your energetic peak — you may feel confident, magnetic, communicative, and sensual. Your pain tolerance is higher, your verbal skills sharpen, and your body is literally glowing (higher collagen production!). This is your inner summer. Your body temperature may rise slightly. Embrace your fullness and radiance.",
    nutrition: {
      focus: "Anti-inflammatory, fiber-rich foods to support estrogen detoxification",
      foods: [
        "Cruciferous vegetables (broccoli, Brussels sprouts, cauliflower)",
        "Fresh fruits: raspberries, strawberries, coconut",
        "Quinoa & whole grains for sustained energy",
        "Wild-caught salmon for omega-3s",
        "Raw nuts & seeds (especially sunflower & sesame)",
        "Light, fresh meals — think Mediterranean",
        "Plenty of water with lemon or cucumber"
      ],
      avoid: "Excess sugar and alcohol — they can increase inflammation when estrogen is high."
    },
    exercise: {
      energy: "Peak — your strongest days!",
      activities: [
        { name: "Power Yoga", type: "yoga", desc: "Arm balances, inversions, challenging flows. You're at your strongest — fly!", duration: "45-60 min" },
        { name: "Capoeira Roda & Sparring", type: "capoeira", desc: "Full roda sessions! Your reflexes, coordination and social energy peak. Challenge yourself with acrobatic movements.", duration: "60-75 min" },
        { name: "High-Energy Dance", type: "dance", desc: "Performance-level dance. Choreography, freestyle battles, or sensual movement. Own the floor.", duration: "45-60 min" },
        { name: "HIIT (Intense)", type: "hiit", desc: "Push it! Tabata-style: 20s all-out / 10s rest × 8. Sprints, plyometrics, kettlebells. Build longevity strength.", duration: "25-35 min" }
      ],
      avoid: "Holding back! This is YOUR time to shine. But always warm up properly."
    }
  },
  luteal: {
    name: "Luteal Phase",
    hawaiian: "Ka Wā Hoʻomākaukau",
    subtitle: "The Time of Preparation",
    days: "Days 17–28",
    moonPhase: "🌘 Waning Moon Energy",
    color: "#7B6B8D",
    gradient: "linear-gradient(135deg, #5E4D6E 0%, #7B6B8D 40%, #9A8BA8 100%)",
    bgSoft: "rgba(123, 107, 141, 0.08)",
    worldNames: [
      { language: "Swahili", name: "Wakati wa Kujiandaa", meaning: "Time of Preparing" },
      { language: "Yoruba", name: "Àkókò Ìmúrasílẹ̀", meaning: "Time of Preparation" },
      { language: "Japanese", name: "準備の時", meaning: "Toki of Preparation" },
      { language: "Sanskrit", name: "सज्जाकालः", meaning: "Sajjākālaḥ" },
      { language: "Portuguese", name: "Tempo de Recolher", meaning: "Time of Gathering In" },
      { language: "Arabic", name: "وقت التهيئة", meaning: "Waqt al-Tahyi'a" },
    ],
    affirmation: [
      "I trust the slowing. I trust the turning inward.",
      "I am enough, even as I soften.",
      "My body is wise in its preparation.",
      "I release what no longer serves me with grace.",
      "I am gentle with myself as the moon wanes."
    ],
    bodyWisdom: "Progesterone rises and your body temperature increases. In the early luteal phase you may still feel energetic, but energy gradually declines as you approach menstruation. You may experience cravings (your metabolism actually speeds up — you need ~200 more calories/day!), breast tenderness, bloating, or mood shifts. This is PMS territory, but understanding it as preparation rather than punishment changes everything. Your brain shifts from outward to inward focus. Nesting energy rises. Honor the winding down.",
    nutrition: {
      focus: "Complex carbs, magnesium-rich foods to support progesterone and ease PMS",
      foods: [
        "Sweet potatoes & squash for complex carbs & comfort",
        "Dark chocolate (yes, honor the craving!) for magnesium",
        "Chickpeas, lentils & beans for B6 and steady energy",
        "Bananas & dates for natural sweetness",
        "Pumpkin seeds & walnuts for omega-3s & magnesium",
        "Warm soups and stews — nourishing and grounding",
        "Chamomile & peppermint tea for calming"
      ],
      avoid: "Excess salt (increases bloating), caffeine (increases anxiety), and refined sugar (crashes make PMS worse)."
    },
    exercise: {
      energy: "Declining — taper with love",
      activities: [
        { name: "Slow Yoga & Stretching", type: "yoga", desc: "Hatha yoga, gentle stretching, breathwork. Forward folds and hip openers feel especially good now.", duration: "30-40 min" },
        { name: "Capoeira Basics & Music", type: "capoeira", desc: "Focus on musicality — play berimbau, sing. Practice basic sequences slowly. Connection over performance.", duration: "30-45 min" },
        { name: "Expressive Dance", type: "dance", desc: "Emotional movement. Dance your feelings. Contemporary, lyrical, or just freeform with music that moves you.", duration: "20-30 min" },
        { name: "Light HIIT / Strength", type: "hiit", desc: "Early luteal: moderate HIIT still works. Late luteal: switch to steady-state walks, light strength, pilates.", duration: "20-30 min" }
      ],
      avoid: "Pushing through exhaustion. Your body is doing important work. Tapering is not giving up — it's listening."
    }
  }
};

const PHASE_ORDER = ["menstrual", "follicular", "ovulatory", "luteal"];

function getPhaseFromDay(dayOfCycle) {
  if (dayOfCycle <= 5) return "menstrual";
  if (dayOfCycle <= 12) return "follicular";
  if (dayOfCycle <= 16) return "ovulatory";
  return "luteal";
}

function getDayOfCycle(periodStartDate) {
  const start = new Date(periodStartDate);
  const today = new Date();
  start.setHours(0,0,0,0);
  today.setHours(0,0,0,0);
  const diffDays = Math.floor((today - start) / (1000 * 60 * 60 * 24)) + 1;
  if (diffDays < 1 || diffDays > 35) return null;
  return Math.min(diffDays, 28);
}

function MoonIcon({ phase, size = 40 }) {
  const moons = { menstrual: "🌑", follicular: "🌒", ovulatory: "🌕", luteal: "🌘" };
  return <span style={{ fontSize: size }}>{moons[phase] || "🌙"}</span>;
}

function FlowerDecoration({ color }) {
  return (
    <div style={{ position: "absolute", top: -30, right: -20, opacity: 0.1, fontSize: 120, transform: "rotate(15deg)", pointerEvents: "none", userSelect: "none" }}>
      ✿
    </div>
  );
}

export default function Mahina() {
  const [screen, setScreen] = useState("welcome");
  const [periodDate, setPeriodDate] = useState("");
  const [dayOfCycle, setDayOfCycle] = useState(null);
  const [currentPhase, setCurrentPhase] = useState(null);
  const [activeTab, setActiveTab] = useState("wisdom");
  const [affirmationIndex, setAffirmationIndex] = useState(0);
  const [breathCount, setBreathCount] = useState(0);
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState("idle");
  const [showAllPhases, setShowAllPhases] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);
  const [worldNameIndex, setWorldNameIndex] = useState(0);

  // Restore saved period date on load
  useEffect(() => {
    setFadeIn(true);
    const saved = localStorage.getItem("mahina-period-date");
    if (saved) {
      const day = getDayOfCycle(saved);
      if (day) {
        setPeriodDate(saved);
        setDayOfCycle(day);
        setCurrentPhase(getPhaseFromDay(day));
        setScreen("dashboard");
      }
    }
  }, []);

  useEffect(() => {
    if (screen === "dashboard" && currentPhase) {
      const interval = setInterval(() => {
        setAffirmationIndex(prev => (prev + 1) % PHASE_DATA[currentPhase].affirmation.length);
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [screen, currentPhase]);

  useEffect(() => {
    if (screen === "dashboard" && currentPhase) {
      const interval = setInterval(() => {
        setWorldNameIndex(prev => (prev + 1) % PHASE_DATA[currentPhase].worldNames.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [screen, currentPhase]);

  useEffect(() => {
    if (!isBreathing) return;
    const phases = ["inhale", "hold", "exhale", "hold"];
    const durations = [4000, 2000, 4000, 2000];
    let idx = 0;
    let timer;
    const cycle = () => {
      setBreathPhase(phases[idx]);
      timer = setTimeout(() => {
        idx = (idx + 1) % 4;
        if (idx === 0) setBreathCount(c => c + 1);
        cycle();
      }, durations[idx]);
    };
    cycle();
    return () => clearTimeout(timer);
  }, [isBreathing]);

  const handleLogPeriod = () => {
    if (!periodDate) return;
    const day = getDayOfCycle(periodDate);
    if (day) {
      localStorage.setItem("mahina-period-date", periodDate);
      setDayOfCycle(day);
      setCurrentPhase(getPhaseFromDay(day));
      setScreen("dashboard");
    }
  };

  const phaseData = currentPhase ? PHASE_DATA[currentPhase] : null;

  const styles = {
    app: {
      minHeight: "100vh",
      fontFamily: "'Cormorant Garamond', 'Georgia', serif",
      background: currentPhase
        ? `linear-gradient(180deg, ${PHASE_DATA[currentPhase].bgSoft} 0%, #FFF9F5 30%, #FFFAF7 100%)`
        : "linear-gradient(180deg, #FFF5EE 0%, #FFF9F5 50%, #FFFAF7 100%)",
      color: "#3D2B2B",
      transition: "background 1s ease",
      overflowX: "hidden",
    },
    container: {
      maxWidth: 520,
      margin: "0 auto",
      padding: "0 20px 40px",
    }
  };

  // WELCOME SCREEN
  if (screen === "welcome") {
    return (
      <div style={styles.app}>
        <div style={{
          ...styles.container,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          textAlign: "center",
          opacity: fadeIn ? 1 : 0,
          transform: fadeIn ? "translateY(0)" : "translateY(20px)",
          transition: "all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}>
          <div style={{ fontSize: 64, marginBottom: 8, animation: "float 4s ease-in-out infinite" }}>🌺</div>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 52,
            fontWeight: 300,
            letterSpacing: 6,
            color: "#5C1A3A",
            marginBottom: 4,
            lineHeight: 1.1,
          }}>
            Mahina
          </h1>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 16,
            letterSpacing: 4,
            color: "#8B6B6B",
            textTransform: "uppercase",
            marginBottom: 32,
            fontWeight: 400,
          }}>
            Moon · Cycle · Goddess
          </p>
          <p style={{
            fontSize: 18,
            lineHeight: 1.8,
            color: "#6B4A4A",
            maxWidth: 380,
            marginBottom: 40,
            fontStyle: "italic",
            fontWeight: 300,
          }}>
            Your body holds ancient wisdom.<br />
            Like the moon, you move through phases —<br />
            each one sacred, each one whole.
          </p>
          <div style={{
            width: "100%",
            maxWidth: 340,
            marginBottom: 20,
          }}>
            <label style={{
              display: "block",
              fontSize: 13,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#8B6B6B",
              marginBottom: 10,
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 600,
            }}>
              When did your last period start?
            </label>
            <input
              type="date"
              value={periodDate}
              onChange={e => setPeriodDate(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 16px",
                border: "1px solid #D4B5B5",
                borderRadius: 12,
                fontSize: 16,
                fontFamily: "'Cormorant Garamond', serif",
                color: "#5C1A3A",
                background: "rgba(255,255,255,0.7)",
                outline: "none",
                textAlign: "center",
                boxSizing: "border-box",
              }}
            />
          </div>
          <button
            onClick={handleLogPeriod}
            disabled={!periodDate}
            style={{
              padding: "14px 48px",
              background: periodDate ? "linear-gradient(135deg, #8B2252, #A0436E)" : "#D4B5B5",
              color: "#FFF",
              border: "none",
              borderRadius: 30,
              fontSize: 16,
              fontFamily: "'Cormorant Garamond', serif",
              letterSpacing: 3,
              textTransform: "uppercase",
              cursor: periodDate ? "pointer" : "default",
              transition: "all 0.3s ease",
              fontWeight: 600,
              opacity: periodDate ? 1 : 0.5,
            }}
          >
            Begin ✿
          </button>
          <p style={{ fontSize: 12, color: "#B09090", marginTop: 24, maxWidth: 300, lineHeight: 1.6 }}>
            Based on a ~28 day cycle. Log the first day of your most recent period to discover your current phase.
          </p>

          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap');
            @keyframes float {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-8px); }
            }
            @keyframes fadeUp {
              from { opacity: 0; transform: translateY(16px); }
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes breatheIn {
              0% { transform: scale(1); opacity: 0.3; }
              100% { transform: scale(1.4); opacity: 0.6; }
            }
            @keyframes breatheOut {
              0% { transform: scale(1.4); opacity: 0.6; }
              100% { transform: scale(1); opacity: 0.3; }
            }
            @keyframes pulse {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.03); }
            }
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body { margin: 0; }
            input[type="date"]::-webkit-calendar-picker-indicator { opacity: 0.5; }
          `}</style>
        </div>
      </div>
    );
  }

  // DASHBOARD
  return (
    <div style={styles.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap');
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes breatheIn { 0% { transform: scale(1); opacity: 0.3; } 100% { transform: scale(1.5); opacity: 0.5; } }
        @keyframes breatheOut { 0% { transform: scale(1.5); opacity: 0.5; } 100% { transform: scale(1); opacity: 0.3; } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes shimmer { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; }
        .tab-btn { transition: all 0.3s ease; }
        .tab-btn:hover { transform: translateY(-1px); }
        .exercise-card { transition: all 0.3s ease; }
        .exercise-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); }
      `}</style>

      <div style={styles.container}>
        {/* HEADER */}
        <div style={{
          textAlign: "center",
          paddingTop: 32,
          paddingBottom: 16,
          animation: "fadeUp 0.8s ease",
        }}>
          <div style={{ fontSize: 36, marginBottom: 4, animation: "float 4s ease-in-out infinite" }}>🌺</div>
          <h1 style={{
            fontSize: 32,
            fontWeight: 300,
            letterSpacing: 4,
            color: "#5C1A3A",
            marginBottom: 2,
          }}>Mahina</h1>
          <p style={{ fontSize: 11, letterSpacing: 3, color: "#8B6B6B", textTransform: "uppercase" }}>
            Day {dayOfCycle} of your cycle
          </p>
        </div>

        {/* PHASE HERO CARD */}
        <div style={{
          background: phaseData.gradient,
          borderRadius: 24,
          padding: "28px 24px",
          color: "#FFF",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          marginBottom: 20,
          animation: "fadeUp 0.8s ease 0.1s both",
        }}>
          <FlowerDecoration color={phaseData.color} />
          <MoonIcon phase={currentPhase} size={36} />
          <h2 style={{ fontSize: 26, fontWeight: 400, marginTop: 8, letterSpacing: 2 }}>
            {phaseData.name}
          </h2>
          <p style={{ fontSize: 14, opacity: 0.85, letterSpacing: 2, fontStyle: "italic", marginTop: 2 }}>
            {phaseData.hawaiian} — {phaseData.subtitle}
          </p>

          {/* World Names */}
          <div style={{
            marginTop: 10,
            padding: "8px 16px",
            background: "rgba(255,255,255,0.12)",
            borderRadius: 12,
            display: "inline-block",
            minWidth: 200,
            transition: "all 0.5s ease",
          }}>
            <p style={{ fontSize: 10, opacity: 0.6, letterSpacing: 2, textTransform: "uppercase", marginBottom: 2 }}>
              {phaseData.worldNames[worldNameIndex].language}
            </p>
            <p style={{ fontSize: 15, opacity: 0.95, letterSpacing: 1, fontStyle: "italic" }}>
              {phaseData.worldNames[worldNameIndex].name}
            </p>
          </div>

          <p style={{ fontSize: 12, opacity: 0.7, marginTop: 8, letterSpacing: 1 }}>
            {phaseData.days} · {phaseData.moonPhase}
          </p>

          {/* CYCLE DOTS */}
          <div style={{ display: "flex", justifyContent: "center", gap: 3, marginTop: 16 }}>
            {Array.from({ length: 28 }, (_, i) => {
              const dotPhase = getPhaseFromDay(i + 1);
              const isToday = i + 1 === dayOfCycle;
              return (
                <div key={i} style={{
                  width: isToday ? 10 : 5,
                  height: isToday ? 10 : 5,
                  borderRadius: "50%",
                  background: isToday ? "#FFF" : `rgba(255,255,255,${dotPhase === currentPhase ? 0.5 : 0.2})`,
                  transition: "all 0.3s",
                  boxShadow: isToday ? "0 0 8px rgba(255,255,255,0.6)" : "none",
                }} />
              );
            })}
          </div>
        </div>

        {/* AFFIRMATION */}
        <div style={{
          textAlign: "center",
          padding: "20px 16px",
          marginBottom: 20,
          animation: "fadeUp 0.8s ease 0.2s both",
        }}>
          <p style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "#8B6B6B", marginBottom: 8 }}>
            ✿ Affirmation ✿
          </p>
          <p style={{
            fontSize: 20,
            fontStyle: "italic",
            fontWeight: 300,
            color: phaseData.color,
            lineHeight: 1.6,
            minHeight: 52,
            animation: "shimmer 6s ease infinite",
          }}>
            "{phaseData.affirmation[affirmationIndex]}"
          </p>
        </div>

        {/* TAB NAVIGATION */}
        <div style={{
          display: "flex",
          gap: 6,
          marginBottom: 20,
          animation: "fadeUp 0.8s ease 0.3s both",
        }}>
          {[
            { key: "wisdom", label: "Body Wisdom", icon: "🌿" },
            { key: "nutrition", label: "Nourish", icon: "🍃" },
            { key: "movement", label: "Move", icon: "🌊" },
            { key: "breathe", label: "Breathe", icon: "🕊" },
          ].map(tab => (
            <button
              key={tab.key}
              className="tab-btn"
              onClick={() => setActiveTab(tab.key)}
              style={{
                flex: 1,
                padding: "10px 4px",
                border: activeTab === tab.key ? `2px solid ${phaseData.color}` : "2px solid transparent",
                borderRadius: 14,
                background: activeTab === tab.key ? phaseData.bgSoft : "rgba(255,255,255,0.5)",
                color: activeTab === tab.key ? phaseData.color : "#8B6B6B",
                fontSize: 11,
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: activeTab === tab.key ? 700 : 500,
                cursor: "pointer",
                letterSpacing: 0.5,
                lineHeight: 1.3,
              }}
            >
              <span style={{ fontSize: 18, display: "block", marginBottom: 2 }}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB CONTENT */}
        <div style={{ animation: "fadeUp 0.5s ease" }}>

          {/* BODY WISDOM TAB */}
          {activeTab === "wisdom" && (
            <div style={{
              background: "rgba(255,255,255,0.6)",
              borderRadius: 20,
              padding: 24,
              border: `1px solid ${phaseData.color}22`,
            }}>
              <h3 style={{ fontSize: 22, fontWeight: 400, color: phaseData.color, marginBottom: 16, letterSpacing: 1 }}>
                What's happening in your body
              </h3>
              <p style={{ fontSize: 16, lineHeight: 1.9, color: "#4A3535", fontWeight: 300 }}>
                {phaseData.bodyWisdom}
              </p>

              {/* ALL PHASES OVERVIEW */}
              <button
                onClick={() => setShowAllPhases(!showAllPhases)}
                style={{
                  marginTop: 20,
                  padding: "10px 20px",
                  border: `1px solid ${phaseData.color}44`,
                  borderRadius: 20,
                  background: "transparent",
                  color: phaseData.color,
                  fontSize: 13,
                  fontFamily: "'Cormorant Garamond', serif",
                  cursor: "pointer",
                  letterSpacing: 1,
                  fontWeight: 600,
                  width: "100%",
                }}
              >
                {showAllPhases ? "Hide" : "View"} all cycle phases ✿
              </button>

              {showAllPhases && (
                <div style={{ marginTop: 16 }}>
                  {PHASE_ORDER.map(phaseKey => {
                    const pd = PHASE_DATA[phaseKey];
                    const isCurrent = phaseKey === currentPhase;
                    return (
                      <div key={phaseKey} style={{
                        padding: "14px 16px",
                        marginBottom: 8,
                        borderRadius: 14,
                        background: isCurrent ? pd.bgSoft : "rgba(255,255,255,0.4)",
                        border: isCurrent ? `2px solid ${pd.color}44` : "1px solid rgba(0,0,0,0.04)",
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <MoonIcon phase={phaseKey} size={20} />
                          <div>
                            <p style={{ fontSize: 15, fontWeight: 600, color: pd.color }}>{pd.name}</p>
                            <p style={{ fontSize: 12, color: "#8B6B6B", fontStyle: "italic" }}>{pd.hawaiian} · {pd.days}</p>
                            <p style={{ fontSize: 11, color: "#A09090", fontStyle: "italic", marginTop: 2 }}>{pd.worldNames[0].name} ({pd.worldNames[0].language})</p>
                          </div>
                          {isCurrent && <span style={{ marginLeft: "auto", fontSize: 10, background: pd.color, color: "#FFF", padding: "2px 10px", borderRadius: 10, letterSpacing: 1, fontWeight: 600 }}>NOW</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* NUTRITION TAB */}
          {activeTab === "nutrition" && (
            <div style={{
              background: "rgba(255,255,255,0.6)",
              borderRadius: 20,
              padding: 24,
              border: `1px solid ${phaseData.color}22`,
            }}>
              <h3 style={{ fontSize: 22, fontWeight: 400, color: phaseData.color, marginBottom: 6, letterSpacing: 1 }}>
                Nourish Your Body
              </h3>
              <p style={{ fontSize: 14, color: "#6B4A4A", fontStyle: "italic", marginBottom: 20, lineHeight: 1.6 }}>
                {phaseData.nutrition.focus}
              </p>

              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#8B6B6B", marginBottom: 10, fontWeight: 600 }}>
                  ✿ Foods to embrace
                </p>
                {phaseData.nutrition.foods.map((food, i) => (
                  <div key={i} style={{
                    padding: "10px 14px",
                    marginBottom: 6,
                    borderRadius: 12,
                    background: i % 2 === 0 ? phaseData.bgSoft : "rgba(255,255,255,0.4)",
                    fontSize: 15,
                    color: "#4A3535",
                    fontWeight: 300,
                    lineHeight: 1.5,
                  }}>
                    {food}
                  </div>
                ))}
              </div>

              <div style={{
                padding: "14px 16px",
                borderRadius: 14,
                background: "rgba(139, 34, 82, 0.05)",
                border: "1px solid rgba(139, 34, 82, 0.1)",
              }}>
                <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#8B6B6B", marginBottom: 6, fontWeight: 600 }}>
                  🍂 Gentle reminder
                </p>
                <p style={{ fontSize: 14, color: "#6B4A4A", lineHeight: 1.6, fontWeight: 300 }}>
                  {phaseData.nutrition.avoid}
                </p>
              </div>
            </div>
          )}

          {/* MOVEMENT TAB */}
          {activeTab === "movement" && (
            <div style={{
              background: "rgba(255,255,255,0.6)",
              borderRadius: 20,
              padding: 24,
              border: `1px solid ${phaseData.color}22`,
            }}>
              <h3 style={{ fontSize: 22, fontWeight: 400, color: phaseData.color, marginBottom: 6, letterSpacing: 1 }}>
                Move Your Body
              </h3>
              <p style={{ fontSize: 14, color: "#6B4A4A", marginBottom: 20 }}>
                Energy level: <span style={{ fontWeight: 600, color: phaseData.color }}>{phaseData.exercise.energy}</span>
              </p>

              {phaseData.exercise.activities.map((act, i) => {
                const typeIcons = { yoga: "🧘‍♀️", capoeira: "🥋", dance: "💃", hiit: "⚡", general: "🌿" };
                return (
                  <div key={i} className="exercise-card" style={{
                    padding: "18px",
                    marginBottom: 10,
                    borderRadius: 16,
                    background: "#FFF",
                    border: `1px solid ${phaseData.color}15`,
                    boxShadow: "0 2px 12px rgba(0,0,0,0.03)",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <span style={{ fontSize: 24 }}>{typeIcons[act.type]}</span>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 17, fontWeight: 600, color: phaseData.color }}>{act.name}</p>
                        <p style={{ fontSize: 12, color: "#8B6B6B" }}>{act.duration}</p>
                      </div>
                      <span style={{
                        fontSize: 10,
                        padding: "3px 10px",
                        borderRadius: 10,
                        background: phaseData.bgSoft,
                        color: phaseData.color,
                        fontWeight: 600,
                        letterSpacing: 1,
                        textTransform: "uppercase",
                      }}>
                        {act.type}
                      </span>
                    </div>
                    <p style={{ fontSize: 14, color: "#5A4040", lineHeight: 1.7, fontWeight: 300 }}>
                      {act.desc}
                    </p>
                  </div>
                );
              })}

              <div style={{
                padding: "14px 16px",
                marginTop: 10,
                borderRadius: 14,
                background: "rgba(139, 34, 82, 0.05)",
                border: "1px solid rgba(139, 34, 82, 0.1)",
              }}>
                <p style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#8B6B6B", marginBottom: 6, fontWeight: 600 }}>
                  🍂 Listen to your body
                </p>
                <p style={{ fontSize: 14, color: "#6B4A4A", lineHeight: 1.6, fontWeight: 300 }}>
                  {phaseData.exercise.avoid}
                </p>
              </div>
            </div>
          )}

          {/* BREATHE TAB */}
          {activeTab === "breathe" && (
            <div style={{
              background: "rgba(255,255,255,0.6)",
              borderRadius: 20,
              padding: 24,
              border: `1px solid ${phaseData.color}22`,
              textAlign: "center",
            }}>
              <h3 style={{ fontSize: 22, fontWeight: 400, color: phaseData.color, marginBottom: 6, letterSpacing: 1 }}>
                Breathe With Me
              </h3>
              <p style={{ fontSize: 14, color: "#6B4A4A", fontStyle: "italic", marginBottom: 24 }}>
                A moment of stillness before you move through your day
              </p>

              {/* Breathing circle */}
              <div style={{
                width: 180,
                height: 180,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${phaseData.color}22 0%, ${phaseData.color}08 70%)`,
                border: `2px solid ${phaseData.color}33`,
                margin: "0 auto 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                animation: isBreathing
                  ? breathPhase === "inhale"
                    ? "breatheIn 4s ease forwards"
                    : breathPhase === "exhale"
                    ? "breatheOut 4s ease forwards"
                    : "none"
                  : "pulse 3s ease infinite",
                transition: "transform 0.3s ease",
              }}>
                <span style={{ fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: phaseData.color, fontWeight: 600 }}>
                  {!isBreathing ? "Ready" : breathPhase === "inhale" ? "Breathe In" : breathPhase === "exhale" ? "Breathe Out" : "Hold"}
                </span>
                {isBreathing && (
                  <span style={{ fontSize: 11, color: "#8B6B6B", marginTop: 4 }}>
                    Breath {breathCount + 1}
                  </span>
                )}
              </div>

              <button
                onClick={() => {
                  setIsBreathing(!isBreathing);
                  setBreathCount(0);
                  setBreathPhase("idle");
                }}
                style={{
                  padding: "12px 36px",
                  background: isBreathing ? "transparent" : phaseData.gradient,
                  color: isBreathing ? phaseData.color : "#FFF",
                  border: isBreathing ? `2px solid ${phaseData.color}` : "none",
                  borderRadius: 25,
                  fontSize: 14,
                  fontFamily: "'Cormorant Garamond', serif",
                  cursor: "pointer",
                  letterSpacing: 2,
                  fontWeight: 600,
                  textTransform: "uppercase",
                }}
              >
                {isBreathing ? "Pause" : "Begin Breathing"}
              </button>

              <p style={{ fontSize: 13, color: "#8B6B6B", marginTop: 20, lineHeight: 1.7, fontWeight: 300 }}>
                4 seconds in · 2 seconds hold · 4 seconds out<br />
                <span style={{ fontStyle: "italic" }}>Let your body soften with each exhale.</span>
              </p>
            </div>
          )}
        </div>

        {/* LOG NEW PERIOD */}
        <div style={{
          textAlign: "center",
          marginTop: 32,
          paddingTop: 24,
          borderTop: "1px solid rgba(0,0,0,0.05)",
        }}>
          <button
            onClick={() => { localStorage.removeItem("mahina-period-date"); setScreen("welcome"); setPeriodDate(""); setDayOfCycle(null); setCurrentPhase(null); setActiveTab("wisdom"); }}
            style={{
              padding: "10px 28px",
              border: "1px solid #D4B5B5",
              borderRadius: 20,
              background: "transparent",
              color: "#8B6B6B",
              fontSize: 13,
              fontFamily: "'Cormorant Garamond', serif",
              cursor: "pointer",
              letterSpacing: 2,
              fontWeight: 500,
            }}
          >
            🌺 Log New Period
          </button>
          <p style={{ fontSize: 12, color: "#B09090", marginTop: 12, fontStyle: "italic", lineHeight: 1.6 }}>
            You are cyclical. You are whole.<br />
            Every phase of you is beautiful.
          </p>
        </div>
      </div>
    </div>
  );
}
