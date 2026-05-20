import { useState, useEffect, useRef } from "react";

const COLORS = {
  primary: "#1B4F8A",
  primaryLight: "#EBF2FC",
  primaryMid: "#2D6EC8",
  accent: "#E8A020",
  accentLight: "#FEF3E0",
  success: "#1A8754",
  successLight: "#E9F7EF",
  danger: "#C0392B",
  dangerLight: "#FDEDEC",
  warning: "#D4841A",
  warningLight: "#FEF6E7",
  purple: "#6A3FA8",
  purpleLight: "#F0EBF9",
  teal: "#0F7173",
  tealLight: "#E6F4F4",
  gray50: "#F8F9FA",
  gray100: "#F1F3F5",
  gray200: "#E9ECEF",
  gray300: "#DEE2E6",
  gray400: "#CED4DA",
  gray500: "#ADB5BD",
  gray600: "#6C757D",
  gray700: "#495057",
  gray800: "#343A40",
  gray900: "#212529",
  white: "#FFFFFF",
};

const PIPELINE_STAGES = [
  { id: "new", label: "طلب جديد", color: COLORS.gray600, bg: COLORS.gray100 },
  { id: "screening", label: "فرز", color: COLORS.primaryMid, bg: COLORS.primaryLight },
  { id: "contacted", label: "تم التواصل", color: COLORS.teal, bg: COLORS.tealLight },
  { id: "interview1", label: "مقابلة 1", color: COLORS.purple, bg: COLORS.purpleLight },
  { id: "interview2", label: "مقابلة 2", color: COLORS.warning, bg: COLORS.warningLight },
  { id: "technical", label: "اختبار تقني", color: COLORS.accent, bg: COLORS.accentLight },
  { id: "offer", label: "عرض عمل", color: COLORS.success, bg: COLORS.successLight },
  { id: "hired", label: "تم التوظيف", color: "#1A5C38", bg: "#D0EDD9" },
  { id: "rejected", label: "مرفوض", color: COLORS.danger, bg: COLORS.dangerLight },
];

const DEPARTMENTS = ["تقنية المعلومات", "المبيعات", "الموارد البشرية", "المالية", "التشغيل", "التسويق", "خدمة العملاء"];
const SOURCES = ["Wuzzuf", "Forasna", "Facebook", "LinkedIn", "توصية", "Walk-in", "موقع الشركة"];
const JOB_TYPES = ["دوام كامل", "دوام جزئي", "عن بُعد", "هجين"];
const BRANCHES = ["القاهرة - المقر الرئيسي", "الإسكندرية", "الجيزة", "أسيوط"];

const MOCK_JOBS = [
  { id: 1, title: "مطور Frontend React", department: "تقنية المعلومات", branch: BRANCHES[0], type: "دوام كامل", status: "مفتوح", required: 2, salaryMin: 15000, salaryMax: 25000, recruiter: "محمد علي", publishDate: "2026-04-01", expiryDate: "2026-06-30", description: "نبحث عن مطور React متمرس للانضمام لفريقنا التقني.", applicants: 23 },
  { id: 2, title: "مدير مبيعات", department: "المبيعات", branch: BRANCHES[1], type: "دوام كامل", status: "مفتوح", required: 1, salaryMin: 12000, salaryMax: 18000, recruiter: "سارة أحمد", publishDate: "2026-04-10", expiryDate: "2026-05-31", description: "مدير مبيعات ذو خبرة لإدارة فريق مكون من 10 أفراد.", applicants: 47 },
  { id: 3, title: "محاسب أول", department: "المالية", branch: BRANCHES[0], type: "دوام كامل", status: "مفتوح", required: 1, salaryMin: 10000, salaryMax: 14000, recruiter: "محمد علي", publishDate: "2026-03-20", expiryDate: "2026-05-20", description: "محاسب أول للإشراف على العمليات المالية اليومية.", applicants: 31 },
  { id: 4, title: "مصمم UI/UX", department: "التسويق", branch: BRANCHES[0], type: "هجين", status: "مغلق", required: 1, salaryMin: 8000, salaryMax: 14000, recruiter: "سارة أحمد", publishDate: "2026-02-01", expiryDate: "2026-04-01", description: "مصمم إبداعي لتصميم تجربة المستخدم.", applicants: 18 },
  { id: 5, title: "أخصائي خدمة عملاء", department: "خدمة العملاء", branch: BRANCHES[2], type: "دوام كامل", status: "مفتوح", required: 3, salaryMin: 5000, salaryMax: 7000, recruiter: "أميرة حسن", publishDate: "2026-04-15", expiryDate: "2026-06-15", description: "أخصائيون لتقديم دعم عملاء متميز.", applicants: 62 },
];

const MOCK_CANDIDATES = [
  { id: 1, name: "أحمد محمود سالم", phone: "01012345678", email: "ahmed@gmail.com", city: "القاهرة", age: 27, experience: 4, currentJob: "مطور في شركة تك", cv: "ahmed_cv.pdf", source: "Wuzzuf", stage: "interview1", jobId: 1, recruiter: "محمد علي", notes: "خبرة جيدة في React وTypeScript", appliedDate: "2026-04-05", rating: 4 },
  { id: 2, name: "فاطمة حسن علي", phone: "01198765432", email: "fatima@gmail.com", city: "الإسكندرية", age: 32, experience: 8, currentJob: "مدير مبيعات إقليمي", cv: "fatima_cv.pdf", source: "LinkedIn", stage: "offer", jobId: 2, recruiter: "سارة أحمد", notes: "ممتازة في إدارة الفرق وتحقيق الأهداف", appliedDate: "2026-04-12", rating: 5 },
  { id: 3, name: "محمد عبد الله الجمال", phone: "01567890123", email: "moh@gmail.com", city: "الجيزة", age: 25, experience: 2, currentJob: "محاسب مبتدئ", cv: "moh_cv.pdf", source: "Forasna", stage: "screening", jobId: 3, recruiter: "محمد علي", notes: "حديث التخرج، يحتاج تقييم إضافي", appliedDate: "2026-03-25", rating: 3 },
  { id: 4, name: "نور محمد إبراهيم", phone: "01234567890", email: "noor@gmail.com", city: "القاهرة", age: 29, experience: 5, currentJob: "مصممة في ستوديو إبداع", cv: "noor_cv.pdf", source: "Facebook", stage: "hired", jobId: 4, recruiter: "سارة أحمد", notes: "محترفة جداً، بورتفوليو رائع", appliedDate: "2026-02-10", rating: 5 },
  { id: 5, name: "كريم طارق يوسف", phone: "01099887766", email: "karim@gmail.com", city: "القاهرة", age: 24, experience: 1, currentJob: "خريج حديث", cv: "karim_cv.pdf", source: "توصية", stage: "new", jobId: 5, recruiter: "أميرة حسن", notes: "شخصية ممتازة وطاقة عالية", appliedDate: "2026-04-18", rating: 3 },
  { id: 6, name: "هناء سمير رضا", phone: "01155443322", email: "hanaa@gmail.com", city: "أسيوط", age: 31, experience: 6, currentJob: "مدير خدمة عملاء", cv: "hanaa_cv.pdf", source: "LinkedIn", stage: "interview2", jobId: 5, recruiter: "أميرة حسن", notes: "تجربة رائعة في مراكز الاتصال", appliedDate: "2026-04-16", rating: 4 },
  { id: 7, name: "يوسف علاء الدين", phone: "01022334455", email: "yousef@gmail.com", city: "القاهرة", age: 28, experience: 3, currentJob: "مطور backend", cv: "yousef_cv.pdf", source: "Walk-in", stage: "technical", jobId: 1, recruiter: "محمد علي", notes: "خبرة Node.js جيدة، يحتاج تقييم React", appliedDate: "2026-04-08", rating: 3 },
  { id: 8, name: "رانيا خالد محمود", phone: "01777889900", email: "rania@gmail.com", city: "القاهرة", age: 26, experience: 3, currentJob: "محاسبة في شركة مقاولات", cv: "rania_cv.pdf", source: "Wuzzuf", stage: "contacted", jobId: 3, recruiter: "محمد علي", notes: "خلفية محاسبية قوية", appliedDate: "2026-03-28", rating: 4 },
  { id: 9, name: "إبراهيم عادل حسين", phone: "01088776655", email: "ibrahim@gmail.com", city: "القاهرة", age: 35, experience: 10, currentJob: "مدير مبيعات", cv: "ibrahim_cv.pdf", source: "Facebook", stage: "rejected", jobId: 2, recruiter: "سارة أحمد", notes: "الخبرة أعلى من المطلوب، طلب راتب كبير", appliedDate: "2026-04-11", rating: 2 },
  { id: 10, name: "منى صالح عمر", phone: "01344556677", email: "mona@gmail.com", city: "الإسكندرية", age: 23, experience: 1, currentJob: "خريجة جديدة", cv: "mona_cv.pdf", source: "موقع الشركة", stage: "new", jobId: 5, recruiter: "أميرة حسن", notes: "اهتمام قوي بالعمل في خدمة العملاء", appliedDate: "2026-04-19", rating: 3 },
];

const MOCK_INTERVIEWS = [
  { id: 1, candidateId: 1, jobId: 1, date: "2026-05-10", time: "10:00", interviewer: "د. أحمد فؤاد", type: "شخصية", result: "مقبول", notes: "أداء ممتاز، موصى بالمتابعة" },
  { id: 2, candidateId: 6, jobId: 5, date: "2026-05-12", time: "14:00", interviewer: "أميرة حسن", type: "عبر الإنترنت", result: "قيد المراجعة", notes: "بحاجة لمقابلة ثانية" },
  { id: 3, candidateId: 7, jobId: 1, date: "2026-05-15", time: "11:00", interviewer: "م. سامي رامي", type: "تقنية", result: "مقبول", notes: "اجتاز الاختبار التقني بنجاح" },
  { id: 4, candidateId: 2, jobId: 2, date: "2026-05-08", time: "09:00", interviewer: "المدير التنفيذي", type: "نهائية", result: "مقبول", notes: "تم إرسال عرض العمل" },
];

const USERS = [
  { id: 1, name: "محمد علي", email: "m.ali@company.com", role: "admin", department: "الموارد البشرية", active: true },
  { id: 2, name: "سارة أحمد", email: "s.ahmed@company.com", role: "recruiter", department: "الموارد البشرية", active: true },
  { id: 3, name: "أميرة حسن", email: "a.hassan@company.com", role: "recruiter", department: "الموارد البشرية", active: true },
  { id: 4, name: "د. أحمد فؤاد", email: "a.fouad@company.com", role: "interviewer", department: "تقنية المعلومات", active: true },
  { id: 5, name: "م. سامي رامي", email: "s.rami@company.com", role: "interviewer", department: "تقنية المعلومات", active: true },
];

const ROLE_LABELS = { admin: "مدير النظام", recruiter: "موظف توظيف", interviewer: "مقابل", manager: "مدير HR", viewer: "مشاهد فقط" };
const ROLE_COLORS = { admin: { c: COLORS.danger, bg: COLORS.dangerLight }, recruiter: { c: COLORS.primaryMid, bg: COLORS.primaryLight }, interviewer: { c: COLORS.purple, bg: COLORS.purpleLight }, manager: { c: COLORS.teal, bg: COLORS.tealLight }, viewer: { c: COLORS.gray600, bg: COLORS.gray100 } };

// ─── helpers ───────────────────────────────────────────────────────────────
const fmt = (n) => n?.toLocaleString("ar-EG") || "0";
const stageInfo = (id) => PIPELINE_STAGES.find((s) => s.id === id) || PIPELINE_STAGES[0];
const jobName = (id, jobs) => jobs.find((j) => j.id === id)?.title || "—";

// ─── Reusable UI ───────────────────────────────────────────────────────────
const Badge = ({ children, color = COLORS.gray600, bg = COLORS.gray100 }) => (
  <span style={{ display: "inline-block", padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, color, background: bg, whiteSpace: "nowrap" }}>{children}</span>
);

const Card = ({ children, style = {} }) => (
  <div style={{ background: COLORS.white, borderRadius: 14, border: `1px solid ${COLORS.gray200}`, padding: "20px 24px", ...style }}>{children}</div>
);

const StatCard = ({ label, value, icon, color = COLORS.primary, sub }) => (
  <div style={{ background: COLORS.white, borderRadius: 14, border: `1px solid ${COLORS.gray200}`, padding: "20px 24px", display: "flex", alignItems: "flex-start", gap: 16 }}>
    <div style={{ width: 48, height: 48, borderRadius: 12, background: color + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{icon}</div>
    <div>
      <div style={{ fontSize: 13, color: COLORS.gray600, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: COLORS.gray900, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: COLORS.gray500, marginTop: 4 }}>{sub}</div>}
    </div>
  </div>
);

const Btn = ({ children, onClick, variant = "primary", size = "md", style = {}, disabled }) => {
  const styles = {
    primary: { background: COLORS.primary, color: COLORS.white, border: "none" },
    secondary: { background: COLORS.white, color: COLORS.gray700, border: `1px solid ${COLORS.gray300}` },
    success: { background: COLORS.success, color: COLORS.white, border: "none" },
    danger: { background: COLORS.danger, color: COLORS.white, border: "none" },
    ghost: { background: "transparent", color: COLORS.primary, border: `1px solid ${COLORS.primary}` },
  };
  const sizes = { sm: { padding: "6px 14px", fontSize: 13 }, md: { padding: "9px 20px", fontSize: 14 }, lg: { padding: "12px 28px", fontSize: 15 } };
  return (
    <button onClick={onClick} disabled={disabled} style={{ borderRadius: 10, fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, transition: "all .15s", display: "inline-flex", alignItems: "center", gap: 6, ...styles[variant], ...sizes[size], ...style }}>
      {children}
    </button>
  );
};

const Input = ({ label, value, onChange, placeholder, type = "text", required }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.gray700, marginBottom: 6 }}>{label}{required && <span style={{ color: COLORS.danger }}> *</span>}</label>}
    <input type={type} value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} style={{ width: "100%", padding: "9px 14px", borderRadius: 10, border: `1px solid ${COLORS.gray300}`, fontSize: 14, color: COLORS.gray900, outline: "none", boxSizing: "border-box", background: COLORS.white, fontFamily: "inherit" }} />
  </div>
);

const Select = ({ label, value, onChange, options, required }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.gray700, marginBottom: 6 }}>{label}{required && <span style={{ color: COLORS.danger }}> *</span>}</label>}
    <select value={value || ""} onChange={(e) => onChange(e.target.value)} style={{ width: "100%", padding: "9px 14px", borderRadius: 10, border: `1px solid ${COLORS.gray300}`, fontSize: 14, color: COLORS.gray900, outline: "none", boxSizing: "border-box", background: COLORS.white, fontFamily: "inherit" }}>
      <option value="">— اختر —</option>
      {options.map((o) => (<option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>))}
    </select>
  </div>
);

const Modal = ({ open, onClose, title, children, width = 600 }) => {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{ background: COLORS.white, borderRadius: 18, width: "100%", maxWidth: width, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.2)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", borderBottom: `1px solid ${COLORS.gray200}` }}>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: COLORS.gray900 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: COLORS.gray500, lineHeight: 1 }}>×</button>
        </div>
        <div style={{ padding: "24px" }}>{children}</div>
      </div>
    </div>
  );
};

const Avatar = ({ name, size = 36 }) => {
  const initials = name?.split(" ").slice(0, 2).map((w) => w[0]).join("") || "?";
  const hue = name ? name.charCodeAt(0) * 13 : 200;
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: `hsl(${hue % 360},50%,85%)`, color: `hsl(${hue % 360},50%,35%)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.38, fontWeight: 700, flexShrink: 0 }}>{initials}</div>
  );
};

const Stars = ({ rating }) => (
  <span style={{ color: COLORS.accent, fontSize: 13 }}>{"★".repeat(rating)}{"☆".repeat(5 - rating)}</span>
);

const ProgressBar = ({ value, max, color = COLORS.primaryMid }) => (
  <div style={{ background: COLORS.gray100, borderRadius: 99, height: 8, overflow: "hidden" }}>
    <div style={{ width: `${(value / max) * 100}%`, height: "100%", background: color, borderRadius: 99, transition: "width .4s" }} />
  </div>
);

// ─── SIDEBAR ───────────────────────────────────────────────────────────────
const NAV = [
  { id: "dashboard", label: "لوحة التحكم", icon: "📊" },
  { id: "jobs", label: "الوظائف", icon: "💼" },
  { id: "candidates", label: "المرشحون", icon: "👥" },
  { id: "pipeline", label: "Pipeline", icon: "🔄" },
  { id: "interviews", label: "المقابلات", icon: "🗓️" },
  { id: "reports", label: "التقارير", icon: "📈" },
  { id: "users", label: "المستخدمون", icon: "⚙️" },
];

const Sidebar = ({ active, setActive, sideOpen }) => (
  <aside style={{ width: 240, minWidth: 240, background: COLORS.primary, color: COLORS.white, display: "flex", flexDirection: "column", height: "100vh", position: "sticky", top: 0, transition: "width .3s", overflow: "hidden" }}>
    <div style={{ padding: "28px 24px 20px", borderBottom: `1px solid rgba(255,255,255,.15)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🏢</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.white }}>ارتقاء HR</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,.6)", marginTop: 1 }}>نظام التوظيف</div>
        </div>
      </div>
    </div>
    <nav style={{ padding: "16px 12px", flex: 1, overflowY: "auto" }}>
      {NAV.map((item) => (
        <button key={item.id} onClick={() => setActive(item.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", borderRadius: 10, border: "none", cursor: "pointer", background: active === item.id ? "rgba(255,255,255,.18)" : "transparent", color: active === item.id ? COLORS.white : "rgba(255,255,255,.7)", fontWeight: active === item.id ? 700 : 400, fontSize: 14, marginBottom: 4, transition: "all .15s", textAlign: "right", fontFamily: "inherit" }}>
          <span style={{ fontSize: 18, width: 22, flexShrink: 0 }}>{item.icon}</span>
          {item.label}
        </button>
      ))}
    </nav>
    <div style={{ padding: "16px 20px", borderTop: `1px solid rgba(255,255,255,.15)`, display: "flex", alignItems: "center", gap: 10 }}>
      <Avatar name="محمد علي" size={34} />
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.white }}>محمد علي</div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,.55)" }}>مدير النظام</div>
      </div>
    </div>
  </aside>
);

// ─── DASHBOARD ─────────────────────────────────────────────────────────────
const Dashboard = ({ jobs, candidates, interviews }) => {
  const open = jobs.filter((j) => j.status === "مفتوح").length;
  const hired = candidates.filter((c) => c.stage === "hired").length;
  const today = new Date().toISOString().split("T")[0];
  const todayInterviews = interviews.filter((i) => i.date === today || i.date > today).length;
  const total = candidates.length;

  const sourceData = SOURCES.map((src) => ({ src, count: candidates.filter((c) => c.source === src).length })).filter((s) => s.count > 0).sort((a, b) => b.count - a.count);

  const stageData = PIPELINE_STAGES.slice(0, 6).map((s) => ({ ...s, count: candidates.filter((c) => c.stage === s.id).length }));

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.gray900, margin: 0 }}>لوحة التحكم</h2>
        <p style={{ color: COLORS.gray500, margin: "6px 0 0", fontSize: 14 }}>نظرة عامة على نشاط التوظيف</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        <StatCard label="وظائف مفتوحة" value={open} icon="💼" color={COLORS.primary} sub={`${jobs.length} إجمالي`} />
        <StatCard label="إجمالي المرشحين" value={total} icon="👥" color={COLORS.purple} sub="في جميع المراحل" />
        <StatCard label="تم توظيفهم" value={hired} icon="✅" color={COLORS.success} sub={`${Math.round((hired / total) * 100)}% معدل القبول`} />
        <StatCard label="مقابلات قادمة" value={todayInterviews} icon="🗓️" color={COLORS.accent} sub="هذا الأسبوع" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <Card>
          <h4 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 700, color: COLORS.gray900 }}>المرشحون حسب المرحلة</h4>
          {stageData.map((s) => (
            <div key={s.id} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: COLORS.gray700, fontWeight: 500 }}>{s.label}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.count}</span>
              </div>
              <ProgressBar value={s.count} max={total || 1} color={s.color} />
            </div>
          ))}
        </Card>

        <Card>
          <h4 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 700, color: COLORS.gray900 }}>مصادر التوظيف</h4>
          {sourceData.map((s, i) => (
            <div key={s.src} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: [COLORS.primaryMid, COLORS.accent, COLORS.success, COLORS.purple, COLORS.teal, COLORS.danger, COLORS.warning][i % 7], flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: 14, color: COLORS.gray700 }}>{s.src}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.gray900 }}>{s.count}</span>
              <div style={{ width: 80 }}><ProgressBar value={s.count} max={total || 1} color={[COLORS.primaryMid, COLORS.accent, COLORS.success, COLORS.purple, COLORS.teal, COLORS.danger, COLORS.warning][i % 7]} /></div>
            </div>
          ))}
        </Card>
      </div>

      <Card>
        <h4 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 700, color: COLORS.gray900 }}>🔥 أحدث المرشحين</h4>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: COLORS.gray50 }}>
              {["المرشح", "الوظيفة", "المرحلة", "المصدر", "التقييم"].map((h) => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "right", fontSize: 12, color: COLORS.gray600, fontWeight: 600, borderBottom: `1px solid ${COLORS.gray200}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {candidates.slice(0, 6).map((c) => {
              const stage = stageInfo(c.stage);
              return (
                <tr key={c.id} style={{ borderBottom: `1px solid ${COLORS.gray100}` }}>
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Avatar name={c.name} size={32} />
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.gray900 }}>{c.name}</div>
                        <div style={{ fontSize: 12, color: COLORS.gray500 }}>{c.city}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 14px", fontSize: 13, color: COLORS.gray700 }}>{jobName(c.jobId, jobs)}</td>
                  <td style={{ padding: "12px 14px" }}><Badge color={stage.color} bg={stage.bg}>{stage.label}</Badge></td>
                  <td style={{ padding: "12px 14px", fontSize: 13, color: COLORS.gray600 }}>{c.source}</td>
                  <td style={{ padding: "12px 14px" }}><Stars rating={c.rating} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── JOBS ──────────────────────────────────────────────────────────────────
const JobForm = ({ initial = {}, onSave, onClose }) => {
  const [form, setForm] = useState({ title: "", department: "", branch: "", type: "", status: "مفتوح", required: 1, salaryMin: "", salaryMax: "", recruiter: "", publishDate: "", expiryDate: "", description: "", ...initial });
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Input label="مسمى الوظيفة" value={form.title} onChange={set("title")} required />
        <Select label="القسم" value={form.department} onChange={set("department")} options={DEPARTMENTS} required />
        <Select label="الفرع" value={form.branch} onChange={set("branch")} options={BRANCHES} />
        <Select label="نوع العمل" value={form.type} onChange={set("type")} options={JOB_TYPES} />
        <Input label="العدد المطلوب" value={form.required} onChange={set("required")} type="number" />
        <Select label="الحالة" value={form.status} onChange={set("status")} options={["مفتوح", "مغلق", "متوقف"]} />
        <Input label="الحد الأدنى للراتب (ج.م)" value={form.salaryMin} onChange={set("salaryMin")} type="number" />
        <Input label="الحد الأقصى للراتب (ج.م)" value={form.salaryMax} onChange={set("salaryMax")} type="number" />
        <Input label="المسؤول عن التوظيف" value={form.recruiter} onChange={set("recruiter")} />
        <Input label="تاريخ النشر" value={form.publishDate} onChange={set("publishDate")} type="date" />
        <Input label="تاريخ الانتهاء" value={form.expiryDate} onChange={set("expiryDate")} type="date" />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.gray700, marginBottom: 6 }}>وصف الوظيفة</label>
        <textarea value={form.description} onChange={(e) => set("description")(e.target.value)} rows={4} style={{ width: "100%", padding: "9px 14px", borderRadius: 10, border: `1px solid ${COLORS.gray300}`, fontSize: 14, color: COLORS.gray900, outline: "none", boxSizing: "border-box", resize: "vertical", fontFamily: "inherit" }} />
      </div>
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <Btn variant="secondary" onClick={onClose}>إلغاء</Btn>
        <Btn onClick={() => { if (!form.title) return alert("أدخل مسمى الوظيفة"); onSave(form); }}>💾 حفظ الوظيفة</Btn>
      </div>
    </div>
  );
};

const Jobs = ({ jobs, setJobs, candidates }) => {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("الكل");
  const [modal, setModal] = useState(null);
  const [editJob, setEditJob] = useState(null);

  const filtered = jobs.filter((j) => (filterStatus === "الكل" || j.status === filterStatus) && (j.title.includes(search) || j.department.includes(search)));

  const saveJob = (form) => {
    if (editJob) {
      setJobs((jj) => jj.map((j) => (j.id === editJob.id ? { ...editJob, ...form } : j)));
    } else {
      setJobs((jj) => [...jj, { ...form, id: Date.now(), applicants: 0 }]);
    }
    setModal(null);
    setEditJob(null);
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.gray900, margin: 0 }}>إدارة الوظائف</h2>
          <p style={{ color: COLORS.gray500, margin: "6px 0 0", fontSize: 14 }}>{jobs.length} وظيفة مسجلة</p>
        </div>
        <Btn onClick={() => { setEditJob(null); setModal("add"); }}>➕ وظيفة جديدة</Btn>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 ابحث عن وظيفة..." style={{ flex: 1, padding: "9px 14px", borderRadius: 10, border: `1px solid ${COLORS.gray300}`, fontSize: 14, fontFamily: "inherit" }} />
        {["الكل", "مفتوح", "مغلق", "متوقف"].map((s) => (
          <button key={s} onClick={() => setFilterStatus(s)} style={{ padding: "9px 18px", borderRadius: 10, border: `1px solid ${filterStatus === s ? COLORS.primary : COLORS.gray300}`, background: filterStatus === s ? COLORS.primaryLight : COLORS.white, color: filterStatus === s ? COLORS.primary : COLORS.gray700, fontWeight: filterStatus === s ? 700 : 400, cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>{s}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {filtered.map((job) => {
          const appCount = candidates.filter((c) => c.jobId === job.id).length;
          const hired = candidates.filter((c) => c.jobId === job.id && c.stage === "hired").length;
          return (
            <Card key={job.id} style={{ cursor: "default" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: COLORS.gray900 }}>{job.title}</h3>
                  <div style={{ fontSize: 13, color: COLORS.gray500, marginTop: 4 }}>{job.department} • {job.branch}</div>
                </div>
                <Badge color={job.status === "مفتوح" ? COLORS.success : COLORS.gray600} bg={job.status === "مفتوح" ? COLORS.successLight : COLORS.gray100}>{job.status}</Badge>
              </div>
              <p style={{ fontSize: 13, color: COLORS.gray600, margin: "0 0 14px", lineHeight: 1.6 }}>{job.description?.slice(0, 90)}...</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
                <div style={{ textAlign: "center", background: COLORS.gray50, borderRadius: 10, padding: "10px 0" }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.primaryMid }}>{appCount}</div>
                  <div style={{ fontSize: 11, color: COLORS.gray500 }}>متقدم</div>
                </div>
                <div style={{ textAlign: "center", background: COLORS.gray50, borderRadius: 10, padding: "10px 0" }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.success }}>{hired}</div>
                  <div style={{ fontSize: 11, color: COLORS.gray500 }}>تم توظيفه</div>
                </div>
                <div style={{ textAlign: "center", background: COLORS.gray50, borderRadius: 10, padding: "10px 0" }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.gray700 }}>{job.required}</div>
                  <div style={{ fontSize: 11, color: COLORS.gray500 }}>مطلوب</div>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 12, color: COLORS.gray500 }}>💰 {fmt(job.salaryMin)} - {fmt(job.salaryMax)} ج.م</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Btn size="sm" variant="ghost" onClick={() => { setEditJob(job); setModal("add"); }}>✏️ تعديل</Btn>
                  <Btn size="sm" variant="secondary" onClick={() => setJobs((jj) => jj.filter((j) => j.id !== job.id))}>🗑️</Btn>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal open={modal === "add"} onClose={() => { setModal(null); setEditJob(null); }} title={editJob ? "تعديل الوظيفة" : "إضافة وظيفة جديدة"} width={700}>
        <JobForm initial={editJob || {}} onSave={saveJob} onClose={() => { setModal(null); setEditJob(null); }} />
      </Modal>
    </div>
  );
};

// ─── CANDIDATES ────────────────────────────────────────────────────────────
const CandidateForm = ({ initial = {}, jobs, onSave, onClose }) => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", city: "", age: "", experience: "", currentJob: "", source: "", stage: "new", jobId: "", recruiter: "", notes: "", rating: 3, ...initial });
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Input label="الاسم الكامل" value={form.name} onChange={set("name")} required />
        <Input label="رقم الهاتف" value={form.phone} onChange={set("phone")} />
        <Input label="البريد الإلكتروني" value={form.email} onChange={set("email")} type="email" />
        <Input label="المدينة" value={form.city} onChange={set("city")} />
        <Input label="السن" value={form.age} onChange={set("age")} type="number" />
        <Input label="سنوات الخبرة" value={form.experience} onChange={set("experience")} type="number" />
        <Input label="الوظيفة الحالية" value={form.currentJob} onChange={set("currentJob")} />
        <Select label="المصدر" value={form.source} onChange={set("source")} options={SOURCES} />
        <Select label="الوظيفة المتقدم لها" value={form.jobId} onChange={(v) => set("jobId")(Number(v))} options={jobs.map((j) => ({ value: j.id, label: j.title }))} />
        <Select label="المرحلة" value={form.stage} onChange={set("stage")} options={PIPELINE_STAGES.map((s) => ({ value: s.id, label: s.label }))} />
        <Input label="المسؤول" value={form.recruiter} onChange={set("recruiter")} />
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.gray700, marginBottom: 6 }}>التقييم</label>
          <div style={{ display: "flex", gap: 6 }}>
            {[1, 2, 3, 4, 5].map((r) => (
              <button key={r} onClick={() => set("rating")(r)} style={{ fontSize: 22, background: "none", border: "none", cursor: "pointer", color: r <= form.rating ? COLORS.accent : COLORS.gray300 }}>★</button>
            ))}
          </div>
        </div>
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.gray700, marginBottom: 6 }}>ملاحظات</label>
        <textarea value={form.notes} onChange={(e) => set("notes")(e.target.value)} rows={3} style={{ width: "100%", padding: "9px 14px", borderRadius: 10, border: `1px solid ${COLORS.gray300}`, fontSize: 14, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" }} />
      </div>
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <Btn variant="secondary" onClick={onClose}>إلغاء</Btn>
        <Btn onClick={() => { if (!form.name) return alert("أدخل اسم المرشح"); onSave(form); }}>💾 حفظ</Btn>
      </div>
    </div>
  );
};

const Candidates = ({ candidates, setCandidates, jobs }) => {
  const [search, setSearch] = useState("");
  const [filterStage, setFilterStage] = useState("الكل");
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);

  const filtered = candidates.filter((c) =>
    (filterStage === "الكل" || c.stage === filterStage) &&
    (c.name.includes(search) || c.email?.includes(search) || c.phone?.includes(search))
  );

  const save = (form) => {
    if (selected) {
      setCandidates((cc) => cc.map((c) => (c.id === selected.id ? { ...selected, ...form } : c)));
    } else {
      setCandidates((cc) => [...cc, { ...form, id: Date.now(), appliedDate: new Date().toISOString().split("T")[0] }]);
    }
    setModal(null);
    setSelected(null);
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.gray900, margin: 0 }}>المرشحون</h2>
          <p style={{ color: COLORS.gray500, margin: "6px 0 0", fontSize: 14 }}>{candidates.length} مرشح مسجل</p>
        </div>
        <Btn onClick={() => { setSelected(null); setModal("form"); }}>➕ إضافة مرشح</Btn>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 ابحث بالاسم أو البريد..." style={{ flex: 1, minWidth: 200, padding: "9px 14px", borderRadius: 10, border: `1px solid ${COLORS.gray300}`, fontSize: 14, fontFamily: "inherit" }} />
        <select value={filterStage} onChange={(e) => setFilterStage(e.target.value)} style={{ padding: "9px 14px", borderRadius: 10, border: `1px solid ${COLORS.gray300}`, fontSize: 14, fontFamily: "inherit" }}>
          <option value="الكل">جميع المراحل</option>
          {PIPELINE_STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
      </div>

      <Card style={{ padding: 0, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: COLORS.gray50 }}>
              {["المرشح", "التواصل", "الوظيفة", "المرحلة", "المصدر", "التقييم", "الإجراءات"].map((h) => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "right", fontSize: 12, color: COLORS.gray600, fontWeight: 600, borderBottom: `1px solid ${COLORS.gray200}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => {
              const stage = stageInfo(c.stage);
              return (
                <tr key={c.id} style={{ borderBottom: `1px solid ${COLORS.gray100}`, transition: "background .1s" }} onMouseEnter={(e) => (e.currentTarget.style.background = COLORS.gray50)} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Avatar name={c.name} size={36} />
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.gray900 }}>{c.name}</div>
                        <div style={{ fontSize: 12, color: COLORS.gray500 }}>{c.city} • {c.experience} سنوات خبرة</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ fontSize: 13, color: COLORS.gray700 }}>{c.phone}</div>
                    <div style={{ fontSize: 12, color: COLORS.gray500 }}>{c.email}</div>
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: COLORS.gray700 }}>{jobName(c.jobId, jobs)}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <select value={c.stage} onChange={(e) => setCandidates((cc) => cc.map((x) => x.id === c.id ? { ...x, stage: e.target.value } : x))} style={{ padding: "5px 10px", borderRadius: 8, border: `1px solid ${stage.color}40`, background: stage.bg, color: stage.color, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                      {PIPELINE_STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: COLORS.gray600 }}>{c.source}</td>
                  <td style={{ padding: "14px 16px" }}><Stars rating={c.rating} /></td>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={() => { setSelected(c); setModal("view"); }} style={{ padding: "5px 10px", borderRadius: 8, border: `1px solid ${COLORS.gray300}`, background: COLORS.white, fontSize: 12, cursor: "pointer", color: COLORS.gray700 }}>👁️ عرض</button>
                      <button onClick={() => { setSelected(c); setModal("form"); }} style={{ padding: "5px 10px", borderRadius: 8, border: `1px solid ${COLORS.primaryMid}40`, background: COLORS.primaryLight, fontSize: 12, cursor: "pointer", color: COLORS.primaryMid }}>✏️</button>
                      <button onClick={() => setCandidates((cc) => cc.filter((x) => x.id !== c.id))} style={{ padding: "5px 10px", borderRadius: 8, border: `1px solid ${COLORS.danger}30`, background: COLORS.dangerLight, fontSize: 12, cursor: "pointer", color: COLORS.danger }}>🗑️</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      <Modal open={modal === "form"} onClose={() => { setModal(null); setSelected(null); }} title={selected ? "تعديل المرشح" : "إضافة مرشح جديد"} width={700}>
        <CandidateForm initial={selected || {}} jobs={jobs} onSave={save} onClose={() => { setModal(null); setSelected(null); }} />
      </Modal>

      <Modal open={modal === "view"} onClose={() => { setModal(null); setSelected(null); }} title="ملف المرشح" width={550}>
        {selected && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24, padding: "20px", background: COLORS.primaryLight, borderRadius: 14 }}>
              <Avatar name={selected.name} size={64} />
              <div>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: COLORS.gray900 }}>{selected.name}</h3>
                <div style={{ color: COLORS.gray600, fontSize: 14, margin: "4px 0" }}>{selected.currentJob}</div>
                <Stars rating={selected.rating} />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
              {[
                ["📞 هاتف", selected.phone],
                ["📧 بريد", selected.email],
                ["🏙️ مدينة", selected.city],
                ["🎂 السن", selected.age + " سنة"],
                ["💼 خبرة", selected.experience + " سنوات"],
                ["🔍 مصدر", selected.source],
              ].map(([label, val]) => (
                <div key={label} style={{ background: COLORS.gray50, borderRadius: 10, padding: "10px 14px" }}>
                  <div style={{ fontSize: 12, color: COLORS.gray500, marginBottom: 3 }}>{label}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.gray800 }}>{val}</div>
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.gray700, marginBottom: 8 }}>المرحلة الحالية</div>
              <Badge color={stageInfo(selected.stage).color} bg={stageInfo(selected.stage).bg}>{stageInfo(selected.stage).label}</Badge>
            </div>
            {selected.notes && (
              <div style={{ background: COLORS.accentLight, borderRadius: 10, padding: "12px 16px", borderRight: `3px solid ${COLORS.accent}` }}>
                <div style={{ fontSize: 12, color: COLORS.gray600, marginBottom: 4 }}>📝 ملاحظات</div>
                <div style={{ fontSize: 14, color: COLORS.gray800 }}>{selected.notes}</div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

// ─── PIPELINE (KANBAN) ─────────────────────────────────────────────────────
const Pipeline = ({ candidates, setCandidates, jobs }) => {
  const [dragId, setDragId] = useState(null);
  const [filterJob, setFilterJob] = useState("الكل");

  const filtered = filterJob === "الكل" ? candidates : candidates.filter((c) => c.jobId === Number(filterJob));

  const onDrop = (stageId) => {
    if (!dragId) return;
    setCandidates((cc) => cc.map((c) => (c.id === dragId ? { ...c, stage: stageId } : c)));
    setDragId(null);
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.gray900, margin: 0 }}>Pipeline التوظيف</h2>
          <p style={{ color: COLORS.gray500, margin: "6px 0 0", fontSize: 14 }}>اسحب المرشحين بين المراحل</p>
        </div>
        <select value={filterJob} onChange={(e) => setFilterJob(e.target.value)} style={{ padding: "9px 14px", borderRadius: 10, border: `1px solid ${COLORS.gray300}`, fontSize: 14, fontFamily: "inherit" }}>
          <option value="الكل">جميع الوظائف</option>
          {jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}
        </select>
      </div>

      <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 16 }}>
        {PIPELINE_STAGES.map((stage) => {
          const stageCandidates = filtered.filter((c) => c.stage === stage.id);
          return (
            <div key={stage.id} onDragOver={(e) => e.preventDefault()} onDrop={() => onDrop(stage.id)} style={{ minWidth: 200, maxWidth: 220, background: COLORS.gray50, borderRadius: 14, border: `2px dashed ${COLORS.gray200}`, padding: "12px", flexShrink: 0, transition: "border-color .15s" }} onDragEnter={(e) => (e.currentTarget.style.borderColor = stage.color)} onDragLeave={(e) => (e.currentTarget.style.borderColor = COLORS.gray200)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, padding: "8px 10px", background: stage.bg, borderRadius: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: stage.color }}>{stage.label}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: stage.color, background: COLORS.white, borderRadius: 20, padding: "2px 8px" }}>{stageCandidates.length}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, minHeight: 60 }}>
                {stageCandidates.map((c) => (
                  <div key={c.id} draggable onDragStart={() => setDragId(c.id)} onDragEnd={() => setDragId(null)} style={{ background: COLORS.white, borderRadius: 10, padding: "12px", border: `1px solid ${COLORS.gray200}`, cursor: "grab", transition: "all .15s", opacity: dragId === c.id ? 0.5 : 1 }} onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,.1)"; e.currentTarget.style.transform = "translateY(-2px)"; }} onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <Avatar name={c.name} size={28} />
                      <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.gray900, lineHeight: 1.3 }}>{c.name}</div>
                    </div>
                    <div style={{ fontSize: 11, color: COLORS.gray500, marginBottom: 6, lineHeight: 1.4 }}>{jobName(c.jobId, jobs)}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 10, color: COLORS.gray400 }}>{c.source}</span>
                      <Stars rating={c.rating} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── INTERVIEWS ────────────────────────────────────────────────────────────
const Interviews = ({ interviews, setInterviews, candidates, jobs }) => {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ candidateId: "", jobId: "", date: "", time: "", interviewer: "", type: "شخصية", result: "قيد المراجعة", notes: "" });
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const save = () => {
    setInterviews((ii) => [...ii, { ...form, id: Date.now(), candidateId: Number(form.candidateId), jobId: Number(form.jobId) }]);
    setModal(false);
    setForm({ candidateId: "", jobId: "", date: "", time: "", interviewer: "", type: "شخصية", result: "قيد المراجعة", notes: "" });
  };

  const resultColor = { "مقبول": { c: COLORS.success, bg: COLORS.successLight }, "مرفوض": { c: COLORS.danger, bg: COLORS.dangerLight }, "قيد المراجعة": { c: COLORS.warning, bg: COLORS.warningLight } };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.gray900, margin: 0 }}>المقابلات</h2>
          <p style={{ color: COLORS.gray500, margin: "6px 0 0", fontSize: 14 }}>{interviews.length} مقابلة مسجلة</p>
        </div>
        <Btn onClick={() => setModal(true)}>➕ جدولة مقابلة</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {interviews.map((inv) => {
          const candidate = candidates.find((c) => c.id === inv.candidateId);
          const job = jobs.find((j) => j.id === inv.jobId);
          const res = resultColor[inv.result] || resultColor["قيد المراجعة"];
          return (
            <Card key={inv.id}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Avatar name={candidate?.name} size={40} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.gray900 }}>{candidate?.name || "مرشح غير محدد"}</div>
                    <div style={{ fontSize: 12, color: COLORS.gray500 }}>{job?.title || "وظيفة غير محددة"}</div>
                  </div>
                </div>
                <Badge color={res.c} bg={res.bg}>{inv.result}</Badge>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  ["📅 التاريخ", inv.date],
                  ["⏰ الوقت", inv.time],
                  ["👤 المقابل", inv.interviewer],
                  ["📋 النوع", inv.type],
                ].map(([label, val]) => (
                  <div key={label} style={{ background: COLORS.gray50, borderRadius: 8, padding: "8px 12px" }}>
                    <div style={{ fontSize: 11, color: COLORS.gray500 }}>{label}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.gray800 }}>{val}</div>
                  </div>
                ))}
              </div>
              {inv.notes && <div style={{ marginTop: 12, fontSize: 13, color: COLORS.gray600, background: COLORS.gray50, borderRadius: 8, padding: "8px 12px" }}>📝 {inv.notes}</div>}
              <div style={{ marginTop: 12, display: "flex", justifyContent: "flex-end" }}>
                <button onClick={() => setInterviews((ii) => ii.filter((x) => x.id !== inv.id))} style={{ padding: "5px 12px", borderRadius: 8, border: `1px solid ${COLORS.danger}30`, background: COLORS.dangerLight, fontSize: 12, cursor: "pointer", color: COLORS.danger }}>🗑️ حذف</button>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="جدولة مقابلة جديدة" width={600}>
        <Select label="المرشح" value={form.candidateId} onChange={set("candidateId")} options={candidates.map((c) => ({ value: c.id, label: c.name }))} required />
        <Select label="الوظيفة" value={form.jobId} onChange={set("jobId")} options={jobs.map((j) => ({ value: j.id, label: j.title }))} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Input label="التاريخ" value={form.date} onChange={set("date")} type="date" required />
          <Input label="الوقت" value={form.time} onChange={set("time")} type="time" />
          <Input label="المقابل" value={form.interviewer} onChange={set("interviewer")} />
          <Select label="نوع المقابلة" value={form.type} onChange={set("type")} options={["شخصية", "عبر الإنترنت", "هاتفية", "تقنية", "نهائية"]} />
          <Select label="النتيجة" value={form.result} onChange={set("result")} options={["قيد المراجعة", "مقبول", "مرفوض"]} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.gray700, marginBottom: 6 }}>ملاحظات</label>
          <textarea value={form.notes} onChange={(e) => set("notes")(e.target.value)} rows={3} style={{ width: "100%", padding: "9px 14px", borderRadius: 10, border: `1px solid ${COLORS.gray300}`, fontSize: 14, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" }} />
        </div>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <Btn variant="secondary" onClick={() => setModal(false)}>إلغاء</Btn>
          <Btn onClick={save}>💾 جدولة</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ─── REPORTS ───────────────────────────────────────────────────────────────
const Reports = ({ candidates, jobs, interviews }) => {
  const total = candidates.length;
  const hired = candidates.filter((c) => c.stage === "hired").length;
  const rejected = candidates.filter((c) => c.stage === "rejected").length;
  const hiringRate = total ? Math.round((hired / total) * 100) : 0;

  const bySource = SOURCES.map((src) => ({
    src,
    count: candidates.filter((c) => c.source === src).length,
    hired: candidates.filter((c) => c.source === src && c.stage === "hired").length,
  })).filter((s) => s.count > 0).sort((a, b) => b.count - a.count);

  const byRecruiter = USERS.filter((u) => u.role === "recruiter" || u.role === "admin").map((u) => ({
    name: u.name,
    total: candidates.filter((c) => c.recruiter === u.name).length,
    hired: candidates.filter((c) => c.recruiter === u.name && c.stage === "hired").length,
  })).filter((r) => r.total > 0);

  const funnel = PIPELINE_STAGES.map((s) => ({ ...s, count: candidates.filter((c) => c.stage === s.id).length }));

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.gray900, margin: 0 }}>التقارير والتحليلات</h2>
        <p style={{ color: COLORS.gray500, margin: "6px 0 0", fontSize: 14 }}>تحليل شامل لأداء التوظيف</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        <StatCard label="إجمالي المتقدمين" value={total} icon="👥" color={COLORS.primary} />
        <StatCard label="تم توظيفهم" value={hired} icon="✅" color={COLORS.success} />
        <StatCard label="مرفوضون" value={rejected} icon="❌" color={COLORS.danger} />
        <StatCard label="معدل التوظيف" value={hiringRate + "%"} icon="📊" color={COLORS.purple} sub={`${hired} من ${total}`} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <Card>
          <h4 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 700, color: COLORS.gray900 }}>🔻 قمع التوظيف (Hiring Funnel)</h4>
          {funnel.filter((s) => s.count > 0).map((s, i, arr) => {
            const pct = Math.max(20, Math.round((s.count / total) * 100));
            return (
              <div key={s.id} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: COLORS.gray700 }}>{s.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.count}</span>
                </div>
                <div style={{ background: COLORS.gray100, borderRadius: 4, height: 20, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${pct}%`, background: s.color, opacity: 0.8, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: 10, color: COLORS.white, fontWeight: 700 }}>{pct}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </Card>

        <Card>
          <h4 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 700, color: COLORS.gray900 }}>📡 أداء مصادر التوظيف</h4>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr>
                {["المصدر", "المتقدمون", "المقبولون", "معدل التحويل"].map((h) => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "right", color: COLORS.gray600, fontWeight: 600, borderBottom: `1px solid ${COLORS.gray200}`, fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bySource.map((s) => (
                <tr key={s.src} style={{ borderBottom: `1px solid ${COLORS.gray100}` }}>
                  <td style={{ padding: "10px", fontWeight: 500, color: COLORS.gray800 }}>{s.src}</td>
                  <td style={{ padding: "10px", color: COLORS.gray700 }}>{s.count}</td>
                  <td style={{ padding: "10px", color: COLORS.success, fontWeight: 600 }}>{s.hired}</td>
                  <td style={{ padding: "10px" }}>
                    <Badge color={s.count ? (s.hired / s.count > 0.3 ? COLORS.success : COLORS.warning) : COLORS.gray600} bg={s.count ? (s.hired / s.count > 0.3 ? COLORS.successLight : COLORS.warningLight) : COLORS.gray100}>
                      {s.count ? Math.round((s.hired / s.count) * 100) : 0}%
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <Card>
        <h4 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 700, color: COLORS.gray900 }}>👤 أداء المسؤولين عن التوظيف</h4>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {byRecruiter.map((r) => (
            <div key={r.name} style={{ background: COLORS.gray50, borderRadius: 12, padding: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <Avatar name={r.name} size={36} />
                <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.gray900 }}>{r.name}</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div style={{ textAlign: "center", background: COLORS.white, borderRadius: 8, padding: "8px" }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.primaryMid }}>{r.total}</div>
                  <div style={{ fontSize: 11, color: COLORS.gray500 }}>إجمالي</div>
                </div>
                <div style={{ textAlign: "center", background: COLORS.successLight, borderRadius: 8, padding: "8px" }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.success }}>{r.hired}</div>
                  <div style={{ fontSize: 11, color: COLORS.gray500 }}>وظّفهم</div>
                </div>
              </div>
              <div style={{ marginTop: 10 }}>
                <ProgressBar value={r.hired} max={r.total || 1} color={COLORS.success} />
                <div style={{ fontSize: 11, color: COLORS.gray500, textAlign: "center", marginTop: 4 }}>
                  {r.total ? Math.round((r.hired / r.total) * 100) : 0}% معدل التوظيف
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// ─── USERS ─────────────────────────────────────────────────────────────────
const Users = ({ users, setUsers }) => {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "recruiter", department: "", active: true });
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const save = () => {
    setUsers((uu) => [...uu, { ...form, id: Date.now() }]);
    setModal(false);
    setForm({ name: "", email: "", role: "recruiter", department: "", active: true });
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.gray900, margin: 0 }}>المستخدمون والصلاحيات</h2>
          <p style={{ color: COLORS.gray500, margin: "6px 0 0", fontSize: 14 }}>{users.length} مستخدمون مسجلون</p>
        </div>
        <Btn onClick={() => setModal(true)}>➕ إضافة مستخدم</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {users.map((u) => {
          const rc = ROLE_COLORS[u.role] || ROLE_COLORS.viewer;
          return (
            <Card key={u.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Avatar name={u.name} size={44} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.gray900 }}>{u.name}</div>
                    <div style={{ fontSize: 12, color: COLORS.gray500, marginTop: 2 }}>{u.department}</div>
                  </div>
                </div>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: u.active ? COLORS.success : COLORS.gray400, marginTop: 4 }} title={u.active ? "نشط" : "غير نشط"} />
              </div>
              <div style={{ marginBottom: 14 }}>
                <Badge color={rc.c} bg={rc.bg}>{ROLE_LABELS[u.role] || u.role}</Badge>
              </div>
              <div style={{ fontSize: 13, color: COLORS.gray600, marginBottom: 14, display: "flex", alignItems: "center", gap: 6 }}>
                <span>📧</span> {u.email}
              </div>
              <div style={{ borderTop: `1px solid ${COLORS.gray100}`, paddingTop: 12, display: "flex", justifyContent: "space-between" }}>
                <button onClick={() => setUsers((uu) => uu.map((x) => x.id === u.id ? { ...x, active: !x.active } : x))} style={{ padding: "5px 12px", borderRadius: 8, border: `1px solid ${COLORS.gray300}`, background: COLORS.white, fontSize: 12, cursor: "pointer", color: COLORS.gray700 }}>
                  {u.active ? "⛔ إيقاف" : "✅ تفعيل"}
                </button>
                <button onClick={() => setUsers((uu) => uu.filter((x) => x.id !== u.id))} style={{ padding: "5px 12px", borderRadius: 8, border: `1px solid ${COLORS.danger}30`, background: COLORS.dangerLight, fontSize: 12, cursor: "pointer", color: COLORS.danger }}>🗑️</button>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="إضافة مستخدم جديد" width={500}>
        <Input label="الاسم الكامل" value={form.name} onChange={set("name")} required />
        <Input label="البريد الإلكتروني" value={form.email} onChange={set("email")} type="email" required />
        <Select label="الدور" value={form.role} onChange={set("role")} options={Object.entries(ROLE_LABELS).map(([v, l]) => ({ value: v, label: l }))} />
        <Select label="القسم" value={form.department} onChange={set("department")} options={DEPARTMENTS} />
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
          <Btn variant="secondary" onClick={() => setModal(false)}>إلغاء</Btn>
          <Btn onClick={() => { if (!form.name || !form.email) return alert("أدخل الاسم والبريد الإلكتروني"); save(); }}>💾 حفظ</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ─── MAIN APP ──────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [jobs, setJobs] = useState(MOCK_JOBS);
  const [candidates, setCandidates] = useState(MOCK_CANDIDATES);
  const [interviews, setInterviews] = useState(MOCK_INTERVIEWS);
  const [users, setUsers] = useState(USERS);

  const pages = {
    dashboard: <Dashboard jobs={jobs} candidates={candidates} interviews={interviews} />,
    jobs: <Jobs jobs={jobs} setJobs={setJobs} candidates={candidates} />,
    candidates: <Candidates candidates={candidates} setCandidates={setCandidates} jobs={jobs} />,
    pipeline: <Pipeline candidates={candidates} setCandidates={setCandidates} jobs={jobs} />,
    interviews: <Interviews interviews={interviews} setInterviews={setInterviews} candidates={candidates} jobs={jobs} />,
    reports: <Reports candidates={candidates} jobs={jobs} interviews={interviews} />,
    users: <Users users={users} setUsers={setUsers} />,
  };

  return (
    <div dir="rtl" style={{ display: "flex", minHeight: "100vh", background: COLORS.gray50, fontFamily: "'Noto Kufi Arabic', 'Cairo', 'Segoe UI', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <Sidebar active={page} setActive={setPage} />
      <main style={{ flex: 1, padding: "32px 36px", overflowY: "auto", minWidth: 0 }}>
        {pages[page]}
      </main>
    </div>
  );
}
