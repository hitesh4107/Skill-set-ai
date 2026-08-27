import { useMemo, useState } from "react";
import { JOB_ROLES, JOB_CATEGORIES, type JobRole } from "../data/jobRoles";

interface JobRoleSelectorProps {
  value: string;
  onChange: (role: string) => void;
}

export default function JobRoleSelector({ value, onChange }: JobRoleSelectorProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return JOB_ROLES.filter(
      (r) =>
        (activeCategory === "All" || r.category === activeCategory) &&
        (r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.keySkills.some((s) => s.toLowerCase().includes(q)))
    );
  }, [search, activeCategory]);

  const selectedRole = JOB_ROLES.find((r) => r.title === value);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-white mb-1">Target Job Role</label>
        <p className="text-xs text-secondary mb-3">
          Select a role to personalize your analysis, roadmap, skill gaps, and project recommendations.
        </p>
        <input
          type="text"
          placeholder="Search roles (e.g. Frontend, Data Scientist, DevOps...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-primary placeholder:text-white/30"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", ...JOB_CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              activeCategory === cat
                ? "border-primary bg-primary/15 text-primary"
                : "border-white/10 bg-white/5 text-secondary hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 max-h-80 overflow-y-auto pr-1">
        {filtered.map((role) => (
          <RoleCard key={role.id} role={role} selected={value === role.title} onSelect={() => onChange(role.title)} />
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full text-center text-sm text-secondary py-6">No roles match your search.</p>
        )}
      </div>

      {selectedRole && (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
          <p className="text-sm font-semibold text-primary">{selectedRole.title}</p>
          <p className="text-xs text-secondary mt-1">{selectedRole.description}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {selectedRole.keySkills.map((skill) => (
              <span key={skill} className="rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] text-secondary">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function RoleCard({ role, selected, onSelect }: { role: JobRole; selected: boolean; onSelect: () => void }) {
  return (
    <button
      onClick={onSelect}
      className={`flex flex-col items-start rounded-xl border-2 p-4 text-left transition-all ${
        selected
          ? "border-primary bg-primary/10"
          : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.07]"
      }`}
    >
      <p className="text-sm font-semibold text-white">{role.title}</p>
      <p className="text-[11px] text-secondary mt-0.5 line-clamp-2">{role.description}</p>
      <div className="flex flex-wrap gap-1 mt-2">
        {role.keySkills.slice(0, 3).map((s) => (
          <span key={s} className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-secondary">
            {s}
          </span>
        ))}
        {role.keySkills.length > 3 && (
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-secondary">
            +{role.keySkills.length - 3}
          </span>
        )}
      </div>
    </button>
  );
}
