import { useState, useRef, useEffect } from "react";
import {
  FaThLarge, FaChevronDown, FaPen, FaFolderOpen, FaEye, FaDownload, FaShareAlt,
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaCheckCircle, FaCheck,
  FaLightbulb, FaTimes, FaPlus, FaMagic, FaArrowRight, FaCamera,
  FaTrashAlt, FaUpload, FaSpinner, FaRegFileAlt, FaEdit,
} from "react-icons/fa";
import defaultAvatar from "../../assets/images/profile.png";
import "./Resumecreator.css";
const MAX_PHOTO_MB = 2;

const initialForm = {
  name: "Dinesh Kumar Baskaran",
  email: "dinesh@gmail.com",
  phone: "+91 98765 43210",
  location: "Hosur, Tamil Nadu",
  position: "Python Full Stack Developer",
  experience: "2 Years",
  skills: ["Python", "Django", "React", "FastAPI"],
  template: "Modern Professional",
  tone: "Professional",
};

const templates = [
  { name: "Modern Professional", desc: "Navy side panel, clean sections", cls: "tpl-modern", color: "#0e2255" },
  { name: "Classic", desc: "Light side panel, serif headings", cls: "tpl-classic", color: "#dfe7f8" },
  { name: "Creative", desc: "Teal accent, bold look", cls: "tpl-creative", color: "#0f766e" },
  { name: "Minimal", desc: "Plain white, thin lines", cls: "tpl-minimal", color: "#ffffff" },
];

const tips = [
  "Keep your resume concise and focused.",
  "Highlight your key skills.",
  "Showcase real project links.",
  "Use action verbs (e.g. Developed, Built, Optimized).",
];

const makeSummary = (f) => {
  const exp = f.experience === "Fresher" ? "strong hands-on project experience" : `${f.experience.toLowerCase()} of experience`;
  if (f.tone === "Friendly") {
    return `${f.position} with ${exp} who enjoys turning ideas into reliable web apps with Django, React and a great team.`;
  }
  if (f.tone === "Confident") {
    return `Results-driven ${f.position} with ${exp} delivering scalable, high-performance web applications using Django, React and modern technologies.`;
  }
  return `Passionate ${f.position} with ${exp} in building scalable web applications using Django, React and modern technologies.`;
};

const makeEntry = (form, photo) => ({
  id: Math.random().toString(36).slice(2),
  name: form.name,
  position: form.position,
  template: form.template,
  tone: form.tone,
  date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
  snapshot: { form: { ...form, skills: [...form.skills] }, photo },
});

const printResume = (name) => {
  const source = document.querySelector(".resume .rc-print-target");
  if (!source) return;

  const frame = document.createElement("iframe");
  frame.setAttribute("title", "Resume print document");
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;";
  document.body.appendChild(frame);

  const printDoc = frame.contentDocument;
  printDoc.open();
  printDoc.write("<!doctype html><html><head></head><body></body></html>");
  printDoc.close();

  const base = printDoc.createElement("base");
  base.href = window.location.href;
  printDoc.head.appendChild(base);

  const stylePromises = [];

  document.querySelectorAll('link[rel="stylesheet"]').forEach((original) => {
    const link = printDoc.createElement("link");
    link.rel = "stylesheet";
    link.href = original.href;
    const loaded = new Promise((resolve) => {
      link.onload = resolve;
      link.onerror = resolve;
      setTimeout(resolve, 2500);
    });
    stylePromises.push(loaded);
    printDoc.head.appendChild(link);
  });

  document.querySelectorAll("style").forEach((original) => {
    const style = printDoc.createElement("style");
    style.textContent = original.textContent;
    printDoc.head.appendChild(style);
  });

  const title = `${(name || "My").trim().replace(/\s+/g, "_")}_Resume`;
  printDoc.title = title;

  const wrapper = printDoc.createElement("div");
  wrapper.className = "resume";
  wrapper.appendChild(source.cloneNode(true));
  printDoc.body.appendChild(wrapper);

  const printStyle = printDoc.createElement("style");
  printStyle.textContent = `
    @page { size: A4; margin: 0; }
    html, body {
      width: 210mm !important;
      min-height: 297mm !important;
      margin: 0 !important;
      padding: 0 !important;
      background: #fff !important;
      overflow: visible !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body { font-family: Arial, sans-serif; }
    .resume {
      display: block !important;
      width: 210mm !important;
      margin: 0 !important;
      padding: 10mm !important;
      background: #fff !important;
    }
    .resume .rc-print-target {
      display: flex !important;
      flex-direction: row !important;
      width: 190mm !important;
      max-width: 190mm !important;
      min-height: 277mm !important;
      height: auto !important;
      margin: 0 auto !important;
      border-radius: 0 !important;
      overflow: hidden !important;
      page-break-before: avoid !important;
      break-before: avoid !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    .resume .rc-resume-left {
      flex: 0 0 42mm !important;
      width: 42mm !important;
    }
    .resume .rc-resume-right {
      flex: 1 1 auto !important;
      min-width: 0 !important;
    }
    img { max-width: 100%; }
  `;
  printDoc.head.appendChild(printStyle);

  const cleanup = () => {
    if (frame.parentNode) frame.parentNode.removeChild(frame);
  };

  frame.contentWindow.addEventListener("afterprint", cleanup, { once: true });

  Promise.all(stylePromises).then(() => {
    const images = Array.from(printDoc.images);
    return Promise.all(images.map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise((resolve) => {
        img.onload = resolve;
        img.onerror = resolve;
        setTimeout(resolve, 2000);
      });
    }));
  }).then(() => {
    frame.contentWindow.focus();
    frame.contentWindow.print();
    setTimeout(cleanup, 60000);
  });
};
const chipPins = [45, 57, 69, 81];

const Spark = ({ cx, cy, r, fill = "#ffc94d" }) => (
  <path
    fill={fill}
    d={`M${cx} ${cy - r} Q${cx} ${cy} ${cx + r} ${cy} Q${cx} ${cy} ${cx} ${cy + r} Q${cx} ${cy} ${cx - r} ${cy} Q${cx} ${cy} ${cx} ${cy - r}Z`}
  />
);

const AiChip = () => (
  <svg viewBox="0 0 130 130" xmlns="http://www.w3.org/2000/svg" aria-label="AI chip">
    <defs>
      <radialGradient id="rcGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#8cc4ff" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#8cc4ff" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="rcChipBody" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#4a9bff" />
        <stop offset="100%" stopColor="#1647e0" />
      </linearGradient>
    </defs>
    <circle cx="65" cy="65" r="62" fill="url(#rcGlow)" />
    <g fill="#cfe6ff">
      {chipPins.map((v) => (
        <g key={v}>
          <rect x={v} y="22" width="5" height="14" rx="1.5" />
          <rect x={v} y="94" width="5" height="14" rx="1.5" />
          <rect x="22" y={v} width="14" height="5" rx="1.5" />
          <rect x="94" y={v} width="14" height="5" rx="1.5" />
          <circle cx={v + 2.5} cy="17" r="2.2" />
          <circle cx={v + 2.5} cy="113" r="2.2" />
          <circle cx="17" cy={v + 2.5} r="2.2" />
          <circle cx="113" cy={v + 2.5} r="2.2" />
        </g>
      ))}
    </g>
    <rect x="34" y="34" width="62" height="62" rx="11" fill="url(#rcChipBody)" stroke="#d6ebff" strokeWidth="3" />
    <rect x="42" y="42" width="46" height="46" rx="7" fill="#1a55f2" stroke="#9fd0ff" strokeWidth="1.6" />
    <text
      x="65" y="66" textAnchor="middle" dominantBaseline="central"
      fill="#fff" fontSize="27" fontWeight="800" fontFamily="Segoe UI, Arial, sans-serif"
    >
      AI
    </text>
    <Spark cx={12} cy={40} r={8} />
    <Spark cx={118} cy={44} r={10} />
    <Spark cx={16} cy={100} r={5} />
    <Spark cx={113} cy={100} r={5} />
    <circle cx="6" cy="62" r="1.8" fill="#dcebff" />
    <circle cx="124" cy="72" r="1.8" fill="#dcebff" />
    <circle cx="28" cy="120" r="1.6" fill="#dcebff" />
  </svg>
);
const CustomSelect = ({ id, value, options, onChange }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div
      className={`rc-select ${open ? "open" : ""}`}
      ref={ref}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        id={id}
        type="button"
        className="rc-select-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{value}</span>
        <FaChevronDown />
      </button>

      {open && (
        <ul className="rc-select-menu" role="listbox">
          {options.map((o) => (
            <li
              key={o}
              role="option"
              aria-selected={o === value}
              className={o === value ? "selected" : ""}
              onClick={() => {
                onChange(o);
                setOpen(false);
              }}
            >
              {o}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
const ResumeSheet = ({ form, photo, printable }) => {
  const tpl = templates.find((t) => t.name === form.template) || templates[0];
  const skills = [...new Set([...form.skills, "SQL", "AWS", "Git & GitHub"])];
  const avatarSrc = photo || defaultAvatar;

  return (
    <div className={`rc-resume ${tpl.cls} ${printable ? "rc-print-target" : ""}`}>
      <div className="rc-resume-left">
        <div className="rc-avatar-ring">
          <img className="rc-photo-img" src={avatarSrc} alt={form.name} />
        </div>
        <h3>{form.name}</h3>
        <p className="rc-role">{form.position}</p>
        <hr />
        <ul className="rc-contact">
          <li><FaPhoneAlt /> <span>{form.phone}</span></li>
          <li><FaEnvelope /> <span>{form.email}</span></li>
          <li><FaMapMarkerAlt /> <span>{form.location}</span></li>
        </ul>
        <h4>Skills</h4>
        <hr />
        <ul className="rc-skill-list">
          {skills.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>

      <div className="rc-resume-right">
        <h4>Professional Summary</h4>
        <p>{makeSummary(form)}</p>

        <h4>Experience</h4>
        <strong>Full Stack Developer</strong>
        <strong>Artlysoft Private Limited, Bangalore</strong>
        <em>May 2025 – Present</em>
        <ul>
          <li>Developed and maintained web applications using Django REST and React</li>
          <li>Optimized database queries and reduced latency</li>
          <li>Integrated Razorpay payment solutions</li>
        </ul>

        <h4>Education</h4>
        <strong>BBA – Business Administration</strong>
        <strong>Annamalai University</strong>
        <em>Jun 2017 – May 2020</em>
        <ul><li>Graduated in 2020 with 70%</li></ul>

        <h4>Projects</h4>
        <strong>TalentOS – AI Campus Platform</strong>
        <strong>Django • React • AI</strong>
        <ul><li>A comprehensive platform for learning, placement and career growth</li></ul>
      </div>
    </div>
  );
};
const ResumeCreator = () => {
  const [tab, setTab] = useState("create");
  const [form, setForm] = useState(initialForm);
  const [photo, setPhoto] = useState(null);
  const [previewForm, setPreviewForm] = useState(initialForm);
  const [previewPhoto, setPreviewPhoto] = useState(null);

  const [errors, setErrors] = useState({});
  const [generated, setGenerated] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [saved, setSaved] = useState(() => [makeEntry(initialForm, null)]);

  const [skillInput, setSkillInput] = useState("");
  const [showSkillInput, setShowSkillInput] = useState(false);


  const [previewOpen, setPreviewOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const fileRef = useRef(null);
  const toastTimer = useRef(null);
  const genTimer = useRef(null);

  const notify = (msg, type = "success") => {
    setToast({ msg, type });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => () => {
    clearTimeout(toastTimer.current);
    clearTimeout(genTimer.current);
  }, []);
  useEffect(() => {
    if (!previewOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setPreviewOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [previewOpen]);
  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => (e[k] ? { ...e, [k]: "" } : e));
  };

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !form.skills.some((x) => x.toLowerCase() === s.toLowerCase())) {
      set("skills", [...form.skills, s]);
    }
    setSkillInput("");
    setShowSkillInput(false);
  };

  const removeSkill = (s) => set("skills", form.skills.filter((x) => x !== s));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Enter a valid email address";
    if (form.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a valid phone number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const onPhotoChange = (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      notify("Please choose an image file (JPG or PNG)", "error");
      return;
    }
    if (file.size > MAX_PHOTO_MB * 1024 * 1024) {
      notify(`Image is too large. Max ${MAX_PHOTO_MB} MB`, "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(reader.result);
      notify("Photo uploaded. Click Generate to update preview.");
    };
    reader.onerror = () => notify("Could not read the image", "error");
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setPhoto(null);
    notify("Photo removed", "info");
  };
  const handleGenerate = () => {
    if (generating) return;
    if (!validate()) {
      notify("Please fix the highlighted fields", "error");
      return;
    }
    setGenerating(true);
    genTimer.current = setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
      setPreviewForm({ ...form, skills: [...form.skills] });
      setPreviewPhoto(photo);
      setSaved((s) => [makeEntry(form, photo), ...s]);
      notify("Resume generated successfully");
    }, 1200);
  };
  const handleDownload = () => {
    if (!generated) {
      notify("Generate your resume first", "error");
      return;
    }
    printResume(previewForm.name);
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${previewForm.name} – Resume`, url });
      } else {
        await navigator.clipboard.writeText(url);
        notify("Resume link copied to clipboard");
      }
    } catch (err) {
      if (!err || err.name !== "AbortError") notify("Could not share. Copy the page link instead.", "error");
    }
  };

  const openSaved = (r) => {
    const restoredForm = { ...r.snapshot.form, skills: [...r.snapshot.form.skills] };
    setForm(restoredForm);
    setPhoto(r.snapshot.photo);
    setPreviewForm(restoredForm);
    setPreviewPhoto(r.snapshot.photo);
    setGenerated(true);
    setErrors({});
    setTab("create");
  };

  const downloadSaved = (r) => {
    openSaved(r);
    setTimeout(() => printResume(r.snapshot.form.name), 500);
  };

  const deleteSaved = (id) => {
    setSaved((s) => s.filter((r) => r.id !== id));
    notify("Resume deleted", "info");
  };

  const pickTemplate = (name) => {
    set("template", name);
    setTab("create");
    notify(`${name} template selected. Click Generate to preview.`);
  };


  return (
    <div className="resume">
    <div className="rc-layout">
      <div className="rc-main">

        <div className="rc-content">
          <section className="rc-banner">
            <div className="rc-ai-chip">
              <AiChip />
            </div>

            <div className="rc-banner-text">
              <h1>AI Resume Creator</h1>
              <p>Create a professional resume with AI in minutes</p>
            </div>

            <ul className="rc-banner-list">
              <li><span className="rc-tick"><FaCheck /></span> ATS Friendly</li>
              <li><span className="rc-tick"><FaCheck /></span> Modern Templates</li>
              <li><span className="rc-tick"><FaCheck /></span> Tailored for Jobs</li>
            </ul>

            <div className="rc-doc">
              <span /><span /><span /><span />
              <i className="rc-doc-star" />
            </div>
          </section>

          <div className="rc-grid">
            <section className="rc-panel rc-form-panel">
              <div className="rc-tabs" role="tablist">
                <button type="button" role="tab" aria-selected={tab === "create"} className={tab === "create" ? "active" : ""} onClick={() => setTab("create")}>
                  <FaPen /> <span className="rc-tab-label">Create Resume</span>
                </button>
                <button type="button" role="tab" aria-selected={tab === "my"} className={tab === "my" ? "active" : ""} onClick={() => setTab("my")}>
                  <FaFolderOpen /> <span className="rc-tab-label">My Resumes</span>
                </button>
                <button type="button" role="tab" aria-selected={tab === "templates"} className={tab === "templates" ? "active" : ""} onClick={() => setTab("templates")}>
                  <FaThLarge /> <span className="rc-tab-label">Templates</span>
                </button>
              </div>
              {tab === "create" && (
                <div className="rc-form-body">
                  <h3 className="rc-step"><span>1</span> Your Details</h3>

                  <div className="rc-row">
                    <div className="rc-field">
                      <label htmlFor="rc-name">Full Name <b>*</b></label>
                      <input id="rc-name" className={errors.name ? "error" : ""} value={form.name} onChange={(e) => set("name", e.target.value)} />
                      {errors.name && <p className="rc-error">{errors.name}</p>}
                    </div>
                    <div className="rc-field">
                      <label htmlFor="rc-email">Email Address <b>*</b></label>
                      <input id="rc-email" type="email" className={errors.email ? "error" : ""} value={form.email} onChange={(e) => set("email", e.target.value)} />
                      {errors.email && <p className="rc-error">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="rc-row">
                    <div className="rc-field">
                      <label htmlFor="rc-phone">Phone Number <b>*</b></label>
                      <input id="rc-phone" type="tel" className={errors.phone ? "error" : ""} value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                      {errors.phone && <p className="rc-error">{errors.phone}</p>}
                    </div>
                    <div className="rc-field">
                      <label htmlFor="rc-location">Location</label>
                      <div className="rc-input-icon">
                        <FaMapMarkerAlt />
                        <input id="rc-location" value={form.location} onChange={(e) => set("location", e.target.value)} />
                      </div>
                    </div>
                  </div>
                  <div className="rc-upload">
                    <div className="rc-upload-preview">
                      {photo ? <img src={photo} alt="Profile preview" /> : <FaCamera />}
                    </div>
                    <div className="rc-upload-text">
                      <strong>Profile Photo</strong>
                      <small>JPG or PNG, max {MAX_PHOTO_MB} MB</small>
                    </div>
                    <div className="rc-upload-actions">
                      <button type="button" className="rc-btn rc-btn-primary" onClick={() => fileRef.current && fileRef.current.click()}>
                        <FaUpload /> {photo ? "Change" : "Upload"}
                      </button>
                      {photo && (
                        <button type="button" className="rc-btn rc-btn-ghost" onClick={removePhoto}>
                          <FaTrashAlt /> Remove
                        </button>
                      )}
                    </div>
                    <input ref={fileRef} type="file" accept="image/*" hidden onChange={onPhotoChange} />
                  </div>

                  <h3 className="rc-step"><span>2</span> Professional Information</h3>
                  <div className="rc-row rc-row-pro">
                    <div className="rc-field">
                      <label htmlFor="rc-position">Current Position</label>
                      <input id="rc-position" value={form.position} onChange={(e) => set("position", e.target.value)} />
                    </div>
                    <div className="rc-field">
                      <label htmlFor="rc-exp">Experience</label>
                      <CustomSelect
                        id="rc-exp"
                        value={form.experience}
                        options={["Fresher", "1 Year", "2 Years", "3 Years", "5+ Years"]}
                        onChange={(v) => set("experience", v)}
                      />
                    </div>
                  </div>

                  <div className="rc-field">
                    <label>Skills</label>
                    <div className="rc-skills">
                      {form.skills.map((s) => (
                        <span className="rc-chip" key={s}>
                          {s}
                          <button type="button" aria-label={`Remove ${s}`} onClick={() => removeSkill(s)}>
                            <FaTimes />
                          </button>
                        </span>
                      ))}
                      {showSkillInput ? (
                        <input
                          className="rc-skill-input"
                          autoFocus
                          value={skillInput}
                          onChange={(e) => setSkillInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") addSkill();
                            if (e.key === "Escape") { setSkillInput(""); setShowSkillInput(false); }
                          }}
                          onBlur={addSkill}
                          placeholder="Skill"
                        />
                      ) : (
                        <button type="button" className="rc-add" onClick={() => setShowSkillInput(true)}>
                          <FaPlus /> Add
                        </button>
                      )}
                    </div>
                  </div>

                  <h3 className="rc-step"><span>3</span> Generate with AI</h3>
                  <div className="rc-row">
                    <div className="rc-field">
                      <label htmlFor="rc-template">Select Template</label>
                      <CustomSelect
                        id="rc-template"
                        value={form.template}
                        options={templates.map((t) => t.name)}
                        onChange={(v) => set("template", v)}
                      />
                    </div>
                    <div className="rc-field">
                      <label htmlFor="rc-tone">Tone</label>
                      <CustomSelect
                        id="rc-tone"
                        value={form.tone}
                        options={["Professional", "Friendly", "Confident"]}
                        onChange={(v) => set("tone", v)}
                      />
                    </div>
                  </div>

                  <button type="button" className="rc-generate" onClick={handleGenerate} disabled={generating}>
                    {generating ? (
                      <><FaSpinner className="rc-spin" /> Generating...</>
                    ) : (
                      <><FaMagic /> Generate Resume with AI <FaArrowRight /></>
                    )}
                  </button>
                </div>
              )}
              {tab === "my" && (
                <div className="rc-form-body">
                  <h3 className="rc-step"><FaFolderOpen className="rc-step-icon" /> My Resumes ({saved.length})</h3>

                  {saved.length === 0 ? (
                    <div className="rc-empty">
                      <FaRegFileAlt />
                      <p>No resumes yet. Generate your first one.</p>
                      <button type="button" className="rc-btn rc-btn-primary" onClick={() => setTab("create")}>
                        <FaPen /> Create Resume
                      </button>
                    </div>
                  ) : (
                    <ul className="rc-list">
                      {saved.map((r) => (
                        <li className="rc-item" key={r.id}>
                          <span className="rc-item-icon"><FaRegFileAlt /></span>
                          <div className="rc-item-info">
                            <strong>{r.name}</strong>
                            <small>{r.position} · {r.template} · {r.date}</small>
                          </div>
                          <div className="rc-item-actions">
                            <button type="button" title="Edit" aria-label="Edit resume" onClick={() => openSaved(r)}><FaEdit /></button>
                            <button type="button" title="Download PDF" aria-label="Download resume" onClick={() => downloadSaved(r)}><FaDownload /></button>
                            <button type="button" title="Delete" aria-label="Delete resume" className="danger" onClick={() => deleteSaved(r.id)}><FaTrashAlt /></button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
              {tab === "templates" && (
                <div className="rc-form-body">
                  <h3 className="rc-step"><FaThLarge className="rc-step-icon" /> Choose a Template</h3>
                  <div className="rc-tpl-grid">
                    {templates.map((t) => {
                      const active = form.template === t.name;
                      return (
                        <button
                          type="button"
                          key={t.name}
                          className={`rc-tpl ${active ? "selected" : ""}`}
                          onClick={() => pickTemplate(t.name)}
                        >
                          {active && (
                            <span className="rc-tpl-badge"><FaCheck /> Active</span>
                          )}
                          <div className="rc-tpl-thumb" style={{ "--thumb": t.color }}>
                            <i />
                            <b />
                          </div>
                          <strong>{t.name}</strong>
                          <small>{t.desc}</small>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
            <section className="rc-panel rc-preview-panel">
              <div className="rc-toolbar">
                <button type="button" onClick={() => setPreviewOpen(true)}>
                  <FaEye /> Preview
                </button>
                <button type="button" onClick={handleDownload}>
                  <FaDownload /> Download PDF
                </button>
                <button type="button" onClick={handleShare}>
                  <FaShareAlt /> Share
                </button>
              </div>

              <div className="rc-preview-wrap">
                <ResumeSheet form={previewForm} photo={previewPhoto} printable />

                <aside className="rc-side">
                  <div className="rc-tips">
                    <h4><FaLightbulb /> Resume Tips</h4>
                    {tips.map((tip) => (
                      <p key={tip}><FaCheckCircle /> <span>{tip}</span></p>
                    ))}
                  </div>

                  <div className="rc-quick">
                    <h4>Quick Actions</h4>
                    <button type="button" onClick={() => setTab("templates")}>
                      <FaThLarge /> Switch Template
                    </button>
                    <button type="button" onClick={() => setTab("my")}>
                      <FaFolderOpen /> Saved Resumes ({saved.length})
                    </button>
                    <button type="button" onClick={handleDownload}>
                      <FaDownload /> Save as PDF
                    </button>
                  </div>
                </aside>
              </div>

              {generated && (
                <div className="rc-success">
                  <FaCheckCircle />
                  <span><strong>Resume Ready!</strong> Your AI-crafted resume is ready to preview or download.</span>
                  <button type="button" onClick={handleDownload}>
                    <FaDownload /> Download PDF
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
      {previewOpen && (
        <div className="rc-modal" role="dialog" aria-modal="true" aria-label="Resume Preview" onClick={() => setPreviewOpen(false)}>
          <div className="rc-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="rc-modal-head">
              <h3>{previewForm.name} – {previewForm.template}</h3>
              <div className="rc-modal-actions">
                <button type="button" className="rc-btn rc-btn-primary" onClick={() => printResume(previewForm.name)}>
                  <FaDownload /> Print / Save PDF
                </button>
                <button type="button" className="rc-modal-close" aria-label="Close preview" onClick={() => setPreviewOpen(false)}>
                  <FaTimes />
                </button>
              </div>
            </div>
            <div className="rc-modal-body">
              <ResumeSheet form={previewForm} photo={previewPhoto} />
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div className={`rc-toast ${toast.type}`} role="status">
          {toast.msg}
        </div>
      )}
    </div>
    </div>
  );
};

export default ResumeCreator;