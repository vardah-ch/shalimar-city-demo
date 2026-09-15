import { useEffect, useState } from "react";
import storage from "../../services/storage";
import { Trash2 } from "lucide-react";

const STATUSES = ["New", "Contacted", "Follow-up", "Closed"];

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    setInquiries(storage.getInquiries());
  }, []);

  const updateStatus = (id, status) => {
    setInquiries(storage.updateInquiryStatus(id, status));
  };

  const remove = (id) => {
    setInquiries(storage.deleteInquiry(id));
  };

  const filtered = filter === "All" ? inquiries : inquiries.filter((i) => i.status === filter);

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="font-display text-2xl text-ink-900">Inquiries</h1>
        <div className="flex gap-2">
          {["All", ...STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border ${filter === s ? "bg-ink-900 text-cream-50 border-ink-900" : "border-ink-900/15 text-ink-700"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-ink-900/10 shadow-soft overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead className="bg-cream-100 text-ink-700/70 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Project</th>
              <th className="px-4 py-3 font-medium">Message</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-900/5">
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-ink-700/50">No inquiries yet.</td></tr>
            )}
            {filtered.map((i) => (
              <tr key={i.id}>
                <td className="px-4 py-3 font-medium text-ink-900">{i.name}</td>
                <td className="px-4 py-3 text-ink-700/70">{i.phone}</td>
                <td className="px-4 py-3 text-ink-700/70">{i.project || "—"}</td>
                <td className="px-4 py-3 text-ink-700/70 max-w-[200px] truncate">{i.message || "—"}</td>
                <td className="px-4 py-3 text-xs text-ink-700/50">{new Date(i.date).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <select
                    value={i.status}
                    onChange={(e) => updateStatus(i.id, e.target.value)}
                    className="text-xs border border-ink-900/15 rounded-md px-2 py-1"
                  >
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => remove(i.id)} aria-label="Delete" className="text-ink-700/50 hover:text-red-600">
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
