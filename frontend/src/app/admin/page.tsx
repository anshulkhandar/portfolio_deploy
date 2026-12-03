"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { API_URL } from "@/lib/api";
import styles from "./Admin.module.css";

type Tab = "resume" | "education" | "skills" | "experience" | "projects" | "messages";

const LIMITS = {
  edu: { degree: 80, institution: 80, field: 60, date: 20, description: 260 },
  skill: { name: 30, category: 25 },
  exp: { company: 50, position: 60, location: 40, date: 20, description: 280 },
  proj: { title: 60, category: 30, description: 280 },
};

function CharLabel({ label, value, max }: { label: string; value: string; max: number }) {
  const len = value.length;
  return (
    <div className={styles.labelRow}>
      <span>{label}</span>
      <span className={`${styles.charCount} ${len >= max * 0.9 ? styles.charCountWarn : ""}`}>
        {len}/{max}
      </span>
    </div>
  );
}

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("resume");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  // Data states
  const [resume, setResume] = useState<any>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [education, setEducation] = useState<any[]>([]);
  const [eduForm, setEduForm] = useState({ id: "", degree: "", institution: "", field: "", startDate: "", endDate: "", description: "" });

  const [skills, setSkills] = useState<any[]>([]);
  const [skillForm, setSkillForm] = useState({ name: "", category: "" });

  const [experience, setExperience] = useState<any[]>([]);
  const [expForm, setExpForm] = useState({ id: "", company: "", position: "", location: "", startDate: "", endDate: "", description: "", technologies: "" });

  const [projects, setProjects] = useState<any[]>([]);
  const [projForm, setProjForm] = useState({ id: "", title: "", category: "", description: "", technologies: "", liveLink: "", githubLink: "" });
  const [projFiles, setProjFiles] = useState<FileList | null>(null);

  const [messages, setMessages] = useState<any[]>([]);

  // Handle token from localStorage or Google OAuth redirect
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");
    const urlError = params.get("error");

    if (urlToken) {
      localStorage.setItem("admin_token", urlToken);
      setToken(urlToken);
      window.history.replaceState(null, "", "/admin");
    } else if (urlError) {
      setAuthError("Google authentication failed or unauthorized.");
      window.history.replaceState(null, "", "/admin");
    } else {
      const saved = localStorage.getItem("admin_token");
      if (saved) setToken(saved);
    }
  }, []);

  const authHeaders = useCallback(
    (isJson = true): HeadersInit => {
      const h: Record<string, string> = {};
      if (token) h["Authorization"] = `Bearer ${token}`;
      if (isJson) h["Content-Type"] = "application/json";
      return h;
    },
    [token]
  );

  const loadTabData = useCallback(async () => {
    if (!token) return;
    try {
      if (activeTab === "resume") {
        const res = await fetch(`${API_URL}/resume`);
        if (res.ok) setResume(await res.json());
      } else if (activeTab === "education") {
        const res = await fetch(`${API_URL}/education`);
        if (res.ok) setEducation(await res.json());
      } else if (activeTab === "skills") {
        const res = await fetch(`${API_URL}/skills`);
        if (res.ok) setSkills(await res.json());
      } else if (activeTab === "experience") {
        const res = await fetch(`${API_URL}/experience`);
        if (res.ok) setExperience(await res.json());
      } else if (activeTab === "projects") {
        const res = await fetch(`${API_URL}/projects`);
        if (res.ok) setProjects(await res.json());
      } else if (activeTab === "messages") {
        const res = await fetch(`${API_URL}/messages`, { headers: authHeaders() });
        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem("admin_token");
          setAuthError("Session expired or invalid token. Please sign in again.");
          setToken(null);
          return;
        }
        if (res.ok) setMessages(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  }, [token, activeTab, authHeaders]);

  useEffect(() => {
    loadTabData();
  }, [loadTabData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      localStorage.setItem("admin_token", data.token);
      setToken(data.token);
    } catch (err: any) {
      setAuthError(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setToken(null);
  };

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 3000);
  };

  // --- RESUME ---
  const handleResumeUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeFile) return;
    setLoading(true);
    const fd = new FormData();
    fd.append("resume", resumeFile);
    const res = await fetch(`${API_URL}/resume`, {
      method: "POST",
      headers: authHeaders(false),
      body: fd,
    });
    setLoading(false);
    if (res.ok) {
      setResumeFile(null);
      flash("Resume updated.");
      loadTabData();
    }
  };

  const handleResumeDelete = async () => {
    const res = await fetch(`${API_URL}/resume`, { method: "DELETE", headers: authHeaders() });
    if (res.ok) {
      setResume(null);
      flash("Resume deleted.");
    }
  };

  // --- EDUCATION ---
  const handleEduSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = eduForm.id ? "PUT" : "POST";
    const url = eduForm.id ? `${API_URL}/education/${eduForm.id}` : `${API_URL}/education`;
    const res = await fetch(url, {
      method,
      headers: authHeaders(),
      body: JSON.stringify(eduForm),
    });
    if (res.ok) {
      setEduForm({ id: "", degree: "", institution: "", field: "", startDate: "", endDate: "", description: "" });
      flash(eduForm.id ? "Education updated." : "Education added.");
      loadTabData();
    }
  };

  const handleEduDelete = async (id: string) => {
    await fetch(`${API_URL}/education/${id}`, { method: "DELETE", headers: authHeaders() });
    loadTabData();
  };

  // --- SKILLS ---
  const handleSkillSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/skills`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(skillForm),
    });
    if (res.ok) {
      setSkillForm({ name: "", category: "" });
      flash("Skill added.");
      loadTabData();
    }
  };

  const handleSkillDelete = async (id: string) => {
    await fetch(`${API_URL}/skills/${id}`, { method: "DELETE", headers: authHeaders() });
    loadTabData();
  };

  // --- EXPERIENCE ---
  const handleExpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...expForm,
      technologies: expForm.technologies.split(",").map((t) => t.trim()).filter(Boolean),
    };
    const method = expForm.id ? "PUT" : "POST";
    const url = expForm.id ? `${API_URL}/experience/${expForm.id}` : `${API_URL}/experience`;
    const res = await fetch(url, {
      method,
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setExpForm({ id: "", company: "", position: "", location: "", startDate: "", endDate: "", description: "", technologies: "" });
      flash(expForm.id ? "Experience updated." : "Experience added.");
      loadTabData();
    }
  };

  const handleExpDelete = async (id: string) => {
    await fetch(`${API_URL}/experience/${id}`, { method: "DELETE", headers: authHeaders() });
    loadTabData();
  };

  // --- PROJECTS ---
  const handleProjSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("title", projForm.title);
    fd.append("category", projForm.category);
    fd.append("description", projForm.description);
    fd.append("technologies", projForm.technologies);
    fd.append("liveLink", projForm.liveLink);
    fd.append("githubLink", projForm.githubLink);
    if (projFiles) {
      Array.from(projFiles).forEach((f) => fd.append("images", f));
    }

    const method = projForm.id ? "PUT" : "POST";
    const url = projForm.id ? `${API_URL}/projects/${projForm.id}` : `${API_URL}/projects`;
    const res = await fetch(url, {
      method,
      headers: authHeaders(false),
      body: fd,
    });
    if (res.ok) {
      setProjForm({ id: "", title: "", category: "", description: "", technologies: "", liveLink: "", githubLink: "" });
      setProjFiles(null);
      flash(projForm.id ? "Project updated." : "Project added.");
      loadTabData();
    }
  };

  const handleProjDelete = async (id: string) => {
    await fetch(`${API_URL}/projects/${id}`, { method: "DELETE", headers: authHeaders() });
    loadTabData();
  };

  // --- MESSAGES ---
  const handleMarkRead = async (id: string) => {
    await fetch(`${API_URL}/messages/${id}`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({ read: true }),
    });
    loadTabData();
  };

  const handleMsgDelete = async (id: string) => {
    await fetch(`${API_URL}/messages/${id}`, { method: "DELETE", headers: authHeaders() });
    loadTabData();
  };

  if (!token) {
    return (
      <main className={styles.adminPage}>
        <div className={styles.loginWrapper}>
          <div className={styles.loginCard}>
            <div className={styles.badge}>SYS // ADMIN ACCESS</div>
            <h1 className={styles.title}>Control Panel</h1>
            <p className={styles.subtitle}>Sign in with JWT credentials or authorized Google account.</p>

            {authError && <div className={styles.errorMsg}>{authError}</div>}

            <form onSubmit={handleLogin}>
              <div className={styles.formGroup}>
                <div className={styles.labelRow}><span>Email</span></div>
                <input className={styles.input} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className={styles.formGroup}>
                <div className={styles.labelRow}><span>Password</span></div>
                <input className={styles.input} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className={styles.primaryBtn} disabled={loading}>
                {loading ? "Authenticating..." : "Sign In"}
              </button>
            </form>

            <a href={`${API_URL}/auth/google`} className={styles.googleBtn}>
              <span>Continue with Google</span>
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.adminPage}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <div className={styles.badge}>SYS // PORTFOLIO CMS</div>
            <h1 className={styles.title}>Admin Dashboard</h1>
          </div>
          <div className={styles.headerActions}>
            <Link href="/" className={styles.secondaryBtn}>View Site</Link>
            <button onClick={handleLogout} className={styles.dangerBtn}>Logout</button>
          </div>
        </header>

        <nav className={styles.tabs}>
          {(["resume", "education", "skills", "experience", "projects", "messages"] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`${styles.tabBtn} ${activeTab === tab ? styles.tabActive : ""}`}
            >
              {tab === "messages" ? "Let's Talk" : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>

        {notice && <div className={styles.statusMsg}>{notice}</div>}

        {/* RESUME */}
        {activeTab === "resume" && (
          <div className={styles.grid}>
            <form className={styles.panel} onSubmit={handleResumeUpload}>
              <h2 className={styles.panelTitle}>Upload Resume (PDF)</h2>
              <div className={styles.formGroup}>
                <input
                  type="file"
                  accept=".pdf"
                  className={styles.input}
                  onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                  required
                />
              </div>
              <button type="submit" className={styles.primaryBtn} disabled={loading}>
                {loading ? "Uploading..." : "Upload & Replace Resume"}
              </button>
            </form>

            <div className={styles.panel}>
              <h2 className={styles.panelTitle}>Current Resume</h2>
              {resume?.url ? (
                <div className={styles.itemCard}>
                  <div>
                    <div className={styles.itemTitle}>Active Resume PDF</div>
                    <a href={resume.url} target="_blank" rel="noreferrer" className={styles.itemMeta}>
                      Open Current Resume ↗
                    </a>
                  </div>
                  <button onClick={handleResumeDelete} className={styles.dangerBtn}>Delete</button>
                </div>
              ) : (
                <p className={styles.itemDesc}>No resume uploaded yet.</p>
              )}
            </div>
          </div>
        )}

        {/* EDUCATION */}
        {activeTab === "education" && (
          <div className={styles.grid}>
            <form className={styles.panel} onSubmit={handleEduSubmit}>
              <h2 className={styles.panelTitle}>{eduForm.id ? "Edit Education" : "Add Education"}</h2>
              <div className={styles.formGroup}>
                <CharLabel label="Degree" value={eduForm.degree} max={LIMITS.edu.degree} />
                <input className={styles.input} maxLength={LIMITS.edu.degree} value={eduForm.degree} onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })} required />
              </div>
              <div className={styles.formGroup}>
                <CharLabel label="Institution" value={eduForm.institution} max={LIMITS.edu.institution} />
                <input className={styles.input} maxLength={LIMITS.edu.institution} value={eduForm.institution} onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })} required />
              </div>
              <div className={styles.formGroup}>
                <CharLabel label="Field" value={eduForm.field} max={LIMITS.edu.field} />
                <input className={styles.input} maxLength={LIMITS.edu.field} value={eduForm.field} onChange={(e) => setEduForm({ ...eduForm, field: e.target.value })} />
              </div>
              <div className={styles.row2}>
                <div className={styles.formGroup}>
                  <CharLabel label="Start" value={eduForm.startDate} max={LIMITS.edu.date} />
                  <input className={styles.input} maxLength={LIMITS.edu.date} value={eduForm.startDate} onChange={(e) => setEduForm({ ...eduForm, startDate: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <CharLabel label="End" value={eduForm.endDate} max={LIMITS.edu.date} />
                  <input className={styles.input} maxLength={LIMITS.edu.date} value={eduForm.endDate} onChange={(e) => setEduForm({ ...eduForm, endDate: e.target.value })} />
                </div>
              </div>
              <div className={styles.formGroup}>
                <CharLabel label="Description" value={eduForm.description} max={LIMITS.edu.description} />
                <textarea className={styles.textarea} rows={3} maxLength={LIMITS.edu.description} value={eduForm.description} onChange={(e) => setEduForm({ ...eduForm, description: e.target.value })} />
              </div>
              <button type="submit" className={styles.primaryBtn}>{eduForm.id ? "Update" : "Add Education"}</button>
            </form>

            <div className={styles.list}>
              {education.map((edu) => (
                <div key={edu._id} className={styles.itemCard}>
                  <div>
                    <div className={styles.itemTitle}>{edu.degree}</div>
                    <div className={styles.itemMeta}>{edu.institution} • {edu.startDate} – {edu.endDate}</div>
                    <p className={styles.itemDesc}>{edu.description}</p>
                  </div>
                  <div className={styles.itemActions}>
                    <button onClick={() => setEduForm({ id: edu._id, degree: edu.degree || "", institution: edu.institution || "", field: edu.field || "", startDate: edu.startDate || "", endDate: edu.endDate || "", description: edu.description || "" })} className={styles.secondaryBtn}>Edit</button>
                    <button onClick={() => handleEduDelete(edu._id)} className={styles.dangerBtn}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <div className={styles.grid}>
            <form className={styles.panel} onSubmit={handleSkillSubmit}>
              <h2 className={styles.panelTitle}>Add Skill</h2>
              <div className={styles.formGroup}>
                <CharLabel label="Skill Name" value={skillForm.name} max={LIMITS.skill.name} />
                <input className={styles.input} maxLength={LIMITS.skill.name} value={skillForm.name} onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })} required />
              </div>
              <div className={styles.formGroup}>
                <CharLabel label="Category" value={skillForm.category} max={LIMITS.skill.category} />
                <input className={styles.input} maxLength={LIMITS.skill.category} value={skillForm.category} onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })} required />
              </div>
              <button type="submit" className={styles.primaryBtn}>Add Skill</button>
            </form>

            <div className={styles.list}>
              {skills.map((s) => (
                <div key={s._id} className={styles.itemCard}>
                  <div>
                    <div className={styles.itemTitle}>{s.name}</div>
                    <div className={styles.itemMeta}>{s.category}</div>
                  </div>
                  <button onClick={() => handleSkillDelete(s._id)} className={styles.dangerBtn}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXPERIENCE */}
        {activeTab === "experience" && (
          <div className={styles.grid}>
            <form className={styles.panel} onSubmit={handleExpSubmit}>
              <h2 className={styles.panelTitle}>{expForm.id ? "Edit Experience" : "Add Experience"}</h2>
              <div className={styles.formGroup}>
                <CharLabel label="Position / Role" value={expForm.position} max={LIMITS.exp.position} />
                <input className={styles.input} maxLength={LIMITS.exp.position} value={expForm.position} onChange={(e) => setExpForm({ ...expForm, position: e.target.value })} required />
              </div>
              <div className={styles.formGroup}>
                <CharLabel label="Company" value={expForm.company} max={LIMITS.exp.company} />
                <input className={styles.input} maxLength={LIMITS.exp.company} value={expForm.company} onChange={(e) => setExpForm({ ...expForm, company: e.target.value })} required />
              </div>
              <div className={styles.formGroup}>
                <CharLabel label="Location" value={expForm.location} max={LIMITS.exp.location} />
                <input className={styles.input} maxLength={LIMITS.exp.location} value={expForm.location} onChange={(e) => setExpForm({ ...expForm, location: e.target.value })} />
              </div>
              <div className={styles.row2}>
                <div className={styles.formGroup}>
                  <CharLabel label="Start" value={expForm.startDate} max={LIMITS.exp.date} />
                  <input className={styles.input} maxLength={LIMITS.exp.date} value={expForm.startDate} onChange={(e) => setExpForm({ ...expForm, startDate: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <CharLabel label="End" value={expForm.endDate} max={LIMITS.exp.date} />
                  <input className={styles.input} maxLength={LIMITS.exp.date} value={expForm.endDate} onChange={(e) => setExpForm({ ...expForm, endDate: e.target.value })} />
                </div>
              </div>
              <div className={styles.formGroup}>
                <CharLabel label="Description" value={expForm.description} max={LIMITS.exp.description} />
                <textarea className={styles.textarea} rows={3} maxLength={LIMITS.exp.description} value={expForm.description} onChange={(e) => setExpForm({ ...expForm, description: e.target.value })} />
              </div>
              <div className={styles.formGroup}>
                <div className={styles.labelRow}><span>Technologies (comma-separated)</span></div>
                <input className={styles.input} value={expForm.technologies} onChange={(e) => setExpForm({ ...expForm, technologies: e.target.value })} placeholder="React, Node.js, MongoDB" />
              </div>
              <button type="submit" className={styles.primaryBtn}>{expForm.id ? "Update" : "Add Experience"}</button>
            </form>

            <div className={styles.list}>
              {experience.map((exp) => (
                <div key={exp._id} className={styles.itemCard}>
                  <div>
                    <div className={styles.itemTitle}>{exp.position}</div>
                    <div className={styles.itemMeta}>{exp.company} • {exp.startDate} – {exp.endDate}</div>
                    <p className={styles.itemDesc}>{exp.description}</p>
                  </div>
                  <div className={styles.itemActions}>
                    <button onClick={() => setExpForm({ id: exp._id, company: exp.company || "", position: exp.position || "", location: exp.location || "", startDate: exp.startDate || "", endDate: exp.endDate || "", description: exp.description || "", technologies: Array.isArray(exp.technologies) ? exp.technologies.join(", ") : "" })} className={styles.secondaryBtn}>Edit</button>
                    <button onClick={() => handleExpDelete(exp._id)} className={styles.dangerBtn}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS */}
        {activeTab === "projects" && (
          <div className={styles.grid}>
            <form className={styles.panel} onSubmit={handleProjSubmit}>
              <h2 className={styles.panelTitle}>{projForm.id ? "Edit Project" : "Add Project"}</h2>
              <div className={styles.formGroup}>
                <CharLabel label="Project Title" value={projForm.title} max={LIMITS.proj.title} />
                <input className={styles.input} maxLength={LIMITS.proj.title} value={projForm.title} onChange={(e) => setProjForm({ ...projForm, title: e.target.value })} required />
              </div>
              <div className={styles.formGroup}>
                <CharLabel label="Category" value={projForm.category} max={LIMITS.proj.category} />
                <input className={styles.input} maxLength={LIMITS.proj.category} value={projForm.category} onChange={(e) => setProjForm({ ...projForm, category: e.target.value })} />
              </div>
              <div className={styles.formGroup}>
                <CharLabel label="Description" value={projForm.description} max={LIMITS.proj.description} />
                <textarea className={styles.textarea} rows={3} maxLength={LIMITS.proj.description} value={projForm.description} onChange={(e) => setProjForm({ ...projForm, description: e.target.value })} required />
              </div>
              <div className={styles.formGroup}>
                <div className={styles.labelRow}><span>Technologies (comma-separated, max 6 shown)</span></div>
                <input className={styles.input} value={projForm.technologies} onChange={(e) => setProjForm({ ...projForm, technologies: e.target.value })} />
              </div>
              <div className={styles.row2}>
                <div className={styles.formGroup}>
                  <div className={styles.labelRow}><span>Live URL</span></div>
                  <input className={styles.input} value={projForm.liveLink} onChange={(e) => setProjForm({ ...projForm, liveLink: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <div className={styles.labelRow}><span>GitHub URL</span></div>
                  <input className={styles.input} value={projForm.githubLink} onChange={(e) => setProjForm({ ...projForm, githubLink: e.target.value })} />
                </div>
              </div>
              <div className={styles.formGroup}>
                <div className={styles.labelRow}><span>Images (up to 5)</span></div>
                <input type="file" multiple accept="image/*" className={styles.input} onChange={(e) => setProjFiles(e.target.files)} />
              </div>
              <button type="submit" className={styles.primaryBtn}>{projForm.id ? "Update Project" : "Add Project"}</button>
            </form>

            <div className={styles.list}>
              {projects.map((p) => (
                <div key={p._id} className={styles.itemCard}>
                  <div>
                    <div className={styles.itemTitle}>{p.title}</div>
                    <div className={styles.itemMeta}>{p.category || "Engineering"}</div>
                    <p className={styles.itemDesc}>{p.description}</p>
                    {Array.isArray(p.images) && p.images.length > 0 && (
                      <div style={{ display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
                        {p.images.map((img: any, idx: number) => (
                          <img
                            key={idx}
                            src={img.url}
                            alt={`${p.title} ${idx + 1}`}
                            style={{ width: "68px", height: "44px", objectFit: "cover", borderRadius: "6px", border: "1px solid var(--color-border-subtle)" }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  <div className={styles.itemActions}>
                    <button onClick={() => setProjForm({ id: p._id, title: p.title || "", category: p.category || "", description: p.description || "", technologies: Array.isArray(p.technologies) ? p.technologies.join(", ") : "", liveLink: p.liveLink || "", githubLink: p.githubLink || "" })} className={styles.secondaryBtn}>Edit</button>
                    <button onClick={() => handleProjDelete(p._id)} className={styles.dangerBtn}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MESSAGES (LET'S TALK) */}
        {activeTab === "messages" && (
          <div className={styles.list}>
            {messages.length === 0 ? (
              <div className={styles.panel}><p className={styles.itemDesc}>No messages yet.</p></div>
            ) : (
              messages.map((m) => (
                <div key={m._id} className={styles.itemCard}>
                  <div>
                    <div className={styles.itemTitle}>{m.subject || "No Subject"} {m.read ? "" : "• NEW"}</div>
                    <div className={styles.itemMeta}>{m.name} ({m.email})</div>
                    <p className={styles.itemDesc}>{m.message}</p>
                  </div>
                  <div className={styles.itemActions}>
                    {!m.read && <button onClick={() => handleMarkRead(m._id)} className={styles.secondaryBtn}>Mark Read</button>}
                    <button onClick={() => handleMsgDelete(m._id)} className={styles.dangerBtn}>Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}

