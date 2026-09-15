import projects from "../../data/projects";
import { Pencil, Eye } from "lucide-react";

export default function AdminProjects() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl text-ink-900">Projects</h1>
        <button className="rounded-full px-5 py-2.5 bg-gold-500 text-ink-950 text-sm font-semibold">+ New Project</button>
      </div>
      <div className="bg-white rounded-xl border border-ink-900/10 shadow-soft overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-cream-100 text-ink-700/70 text-left">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Location</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-900/5">
            {projects.map((p) => (
              <tr key={p.id}>
                <td className="px-5 py-3 font-medium text-ink-900">{p.name}</td>
                <td className="px-5 py-3 text-ink-700/70">{p.location}</td>
                <td className="px-5 py-3 text-ink-700/70">{p.category}</td>
                <td className="px-5 py-3">
                  <span className="text-xs bg-gold-100 text-gold-700 px-2.5 py-1 rounded-full font-medium">Published</span>
                </td>
                <td className="px-5 py-3 text-right">
                  <button className="p-1.5 text-ink-700/60 hover:text-ink-900" aria-label="Edit"><Pencil size={15} /></button>
                  <button className="p-1.5 text-ink-700/60 hover:text-ink-900" aria-label="Preview"><Eye size={15} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-ink-700/50 mt-4">
        Full editing is wired to demo data in <code>src/data/projects.js</code>. Connect a real backend to make this fully editable.
      </p>
    </div>
  );
}
