import React from 'react';
import { Gauge, Eye, Bell, Server, Database, Users } from 'lucide-react';

interface ProjectMockupVisualProps {
  type: 'placeiq' | 'alerta' | 'kyc' | 'loanlens' | 'presentplus';
}

// Every number shown here is a real, measured or configured value from the project's repo.
// No invented users, companies or outcomes.

const Frame: React.FC<{ title: string; badge: string; footerLeft: string; footerRight: string; children: React.ReactNode }> = ({
  title,
  badge,
  footerLeft,
  footerRight,
  children,
}) => (
  <div className="w-full h-full min-h-[340px] sm:min-h-[420px] bg-[#0E0E0E] rounded-xl border border-[#222222] p-4 sm:p-6 flex flex-col justify-between overflow-hidden relative group-hover:border-[#C8FF00]/40 transition-colors">
    <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

    <div className="relative z-10 flex items-center justify-between border-b border-[#222222] pb-3 font-mono-code text-xs">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#C8FF00]" />
        <span className="text-[#F5F5F0] font-semibold tracking-wider uppercase">{title}</span>
      </div>
      <span className="px-2 py-0.5 rounded bg-[#C8FF00]/15 text-[#C8FF00] text-[10px] font-bold tracking-widest uppercase">
        {badge}
      </span>
    </div>

    <div className="relative z-10 my-auto py-3">
      <div className="max-w-md mx-auto bg-[#141414] rounded-lg border border-[#282828] p-3 sm:p-4 shadow-2xl space-y-3">
        {children}
      </div>
    </div>

    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#222222] font-mono-code text-[11px] text-[#A0A0A0]">
      <span>{footerLeft}</span>
      <span className="text-[#C8FF00]">{footerRight}</span>
    </div>
  </div>
);

const BeforeAfter: React.FC<{ label: string; before: string; after: string; gain: string }> = ({ label, before, after, gain }) => (
  <div className="flex items-center justify-between p-2 rounded bg-[#1A1A1A] border border-[#262626] font-mono-code">
    <div>
      <div className="text-[#F5F5F0] font-medium text-[11px]">{label}</div>
      <div className="text-[10px] text-[#A0A0A0]">
        {before} → <span className="text-[#F5F5F0]">{after}</span>
      </div>
    </div>
    <span className="px-2 py-0.5 rounded bg-[#C8FF00]/10 text-[#C8FF00] text-[10px] font-bold">{gain}</span>
  </div>
);

export const ProjectMockupVisual: React.FC<ProjectMockupVisualProps> = ({ type }) => {
  if (type === 'placeiq') {
    return (
      <Frame title="PLACEIQ // BENCHMARKS" badge="MEASURED" footerLeft="SOURCE: BENCHMARKS.MD IN REPO" footerRight="EXPLAIN ANALYZE + LOCUST">
        <div className="flex items-center gap-1.5 text-[10px] text-[#A0A0A0] font-mono-code uppercase tracking-wider pb-2 border-b border-[#222222]">
          <Gauge className="w-3.5 h-3.5 text-[#C8FF00]" /> Before → after optimisation
        </div>
        <div className="space-y-2">
          <BeforeAfter label="Admin applications endpoint" before="1,081 ms" after="26 ms" gain="−97%" />
          <BeforeAfter label="Busiest admin query" before="5.3 ms" after="0.14 ms" gain="38×" />
          <BeforeAfter label="Response size" before="2.7 MB" after="21 KB" gain="PAGINATED" />
        </div>
        <div className="grid grid-cols-3 gap-2 text-center font-mono-code pt-1">
          <div className="p-2 rounded bg-[#1A1A1A] border border-[#262626]">
            <span className="text-[9px] text-[#A0A0A0]">P95 @ 100 USERS</span>
            <div className="text-sm font-bold text-[#F5F5F0]">250 ms</div>
          </div>
          <div className="p-2 rounded bg-[#1A1A1A] border border-[#262626]">
            <span className="text-[9px] text-[#A0A0A0]">PRECISION@5</span>
            <div className="text-sm font-bold text-[#C8FF00]">0.95</div>
          </div>
          <div className="p-2 rounded bg-[#1A1A1A] border border-[#262626]">
            <span className="text-[9px] text-[#A0A0A0]">COVERAGE</span>
            <div className="text-sm font-bold text-[#F5F5F0]">89%</div>
          </div>
        </div>
      </Frame>
    );
  }

  if (type === 'alerta') {
    const levels = [
      { level: 'LEVEL 1', closed: 'Eyes closed 1 s', volume: '30%', width: '30%' },
      { level: 'LEVEL 2', closed: 'Eyes closed 2 s', volume: '65%', width: '65%' },
      { level: 'LEVEL 3', closed: 'Eyes closed 3 s', volume: '100%', width: '100%' },
    ];
    return (
      <Frame title="ALERTA // ALARM_ESCALATION" badge="OPENCV + CNN" footerLeft="DETECTOR & ALERTS ON SEPARATE THREADS" footerRight="FLASK + MJPEG STREAM">
        <div className="flex items-center gap-1.5 text-[10px] text-[#A0A0A0] font-mono-code uppercase tracking-wider pb-2 border-b border-[#222222]">
          <Bell className="w-3.5 h-3.5 text-[#C8FF00]" /> Escalating alarm (alarm volume per level)
        </div>
        <div className="space-y-2 font-mono-code text-xs">
          {levels.map((l) => (
            <div key={l.level} className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-[#F5F5F0]">
                  {l.level} <span className="text-[#A0A0A0]">· {l.closed}</span>
                </span>
                <span className="text-[#C8FF00]">{l.volume}</span>
              </div>
              <div className="h-1.5 w-full bg-[#222222] rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-[#C8FF00]" style={{ width: l.width }} />
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 font-mono-code text-[10px] pt-1">
          <div className="p-2 rounded bg-[#1A1A1A] border border-[#262626] text-[#A0A0A0]">
            <Eye className="w-3 h-3 inline mr-1 text-[#C8FF00]" /> Per-driver calibration
          </div>
          <div className="p-2 rounded bg-[#1A1A1A] border border-[#262626] text-[#A0A0A0]">
            <Eye className="w-3 h-3 inline mr-1 text-[#C8FF00]" /> Auto night mode (CLAHE)
          </div>
        </div>
      </Frame>
    );
  }

  if (type === 'loanlens') {
    const inputs = ['Income', 'Education', 'Employment', 'Loan amount', 'Loan term', 'Marital status', 'Property area', 'Credit history'];
    const steps = ['Clean & fill missing', 'Encode categories', 'Logistic Regression', 'Approve / Reject'];
    return (
      <Frame title="LOANLENS // ML_PIPELINE" badge="FLASK + SCIKIT-LEARN" footerLeft="LR VS RANDOM FOREST COMPARED" footerRight="LIVE DEMO ON VERCEL">
        <div className="flex items-center gap-1.5 text-[10px] text-[#A0A0A0] font-mono-code uppercase tracking-wider pb-2 border-b border-[#222222]">
          <Database className="w-3.5 h-3.5 text-[#C8FF00]" /> Applicant inputs
        </div>
        <div className="flex flex-wrap gap-1.5 font-mono-code">
          {inputs.map((i) => (
            <span key={i} className="px-2 py-0.5 rounded bg-[#1A1A1A] border border-[#262626] text-[10px] text-[#F5F5F0]">
              {i}
            </span>
          ))}
        </div>
        <div className="space-y-1.5 font-mono-code text-[11px] pt-1">
          {steps.map((step, idx) => (
            <div key={step} className="flex items-center gap-2 p-2 rounded bg-[#1A1A1A] border border-[#262626]">
              <span className="text-[10px] font-bold text-[#C8FF00] w-5">{String(idx + 1).padStart(2, '0')}</span>
              <span className={idx === steps.length - 1 ? 'text-[#C8FF00]' : 'text-[#F5F5F0]'}>{step}</span>
            </div>
          ))}
        </div>
      </Frame>
    );
  }

  if (type === 'presentplus') {
    const roles = [
      { role: 'STUDENT', does: 'Attendance, timetable, leave requests' },
      { role: 'TEACHER', does: 'Take attendance, approve leave' },
      { role: 'HOD', does: 'Department records & approvals' },
      { role: 'ADMIN', does: 'Admin dashboard & notifications' },
    ];
    return (
      <Frame title="PRESENTPLUS // ANDROID" badge="JAVA + FIREBASE" footerLeft="TEAM OF 3 · DIPLOMA CAPSTONE" footerRight="2ND PLACE · DISTRICT HACKATHON">
        <div className="flex items-center gap-1.5 text-[10px] text-[#A0A0A0] font-mono-code uppercase tracking-wider pb-2 border-b border-[#222222]">
          <Users className="w-3.5 h-3.5 text-[#C8FF00]" /> One dashboard per role
        </div>
        <div className="space-y-1.5 font-mono-code text-xs">
          {roles.map((r) => (
            <div key={r.role} className="flex items-center justify-between p-2 rounded bg-[#1A1A1A] border border-[#262626]">
              <span className="text-[10px] font-bold text-[#C8FF00] w-16">{r.role}</span>
              <span className="text-[#F5F5F0] text-[11px] text-right">{r.does}</span>
            </div>
          ))}
        </div>
      </Frame>
    );
  }

  // kyc
  const endpoints = [
    { method: 'POST', path: '/api/kyc/search', note: 'my part' },
    { method: 'PUT', path: '/api/kyc/update/{id}', note: 'my part' },
    { method: 'PUT', path: '/api/kyc/status/{id}', note: 'verify / reject' },
    { method: 'GET', path: '/api/kyc/stats', note: 'dashboard' },
  ];
  return (
    <Frame title="KYC_PORTAL // REST_API" badge="SPRING BOOT + ANGULAR" footerLeft="TEAM PROJECT" footerRight="400 / 404 / 409 JSON ERRORS">
      <div className="flex items-center gap-1.5 text-[10px] text-[#A0A0A0] font-mono-code uppercase tracking-wider pb-2 border-b border-[#222222]">
        <Server className="w-3.5 h-3.5 text-[#C8FF00]" /> Endpoints
      </div>
      <div className="space-y-1.5 font-mono-code text-xs">
        {endpoints.map((e) => (
          <div key={e.path} className="flex items-center justify-between p-2 rounded bg-[#1A1A1A] border border-[#262626]">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-[#C8FF00] w-9">{e.method}</span>
              <span className="text-[#F5F5F0] text-[11px]">{e.path}</span>
            </div>
            <span className={`text-[10px] ${e.note === 'my part' ? 'text-[#C8FF00]' : 'text-[#A0A0A0]'}`}>{e.note}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
};
