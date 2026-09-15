import siteConfig from "../../config/site";

export default function AdminSettings() {
  return (
    <div>
      <h1 className="font-display text-2xl text-ink-900 mb-6">Settings</h1>
      <div className="bg-white rounded-xl border border-ink-900/10 shadow-soft p-6 max-w-xl flex flex-col gap-4 text-sm">
        <p className="text-ink-700/70">
          Site-wide settings are managed in <code className="bg-cream-100 px-1.5 py-0.5 rounded">src/config/site.js</code>.
          Update the values there and rebuild the site to apply changes.
        </p>
        <div className="grid grid-cols-2 gap-y-3 gap-x-4 border-t border-ink-900/10 pt-4">
          <span className="text-ink-700/50">Phone</span><span className="text-ink-900 font-medium">{siteConfig.phone}</span>
          <span className="text-ink-700/50">WhatsApp</span><span className="text-ink-900 font-medium">{siteConfig.whatsappNumber || "Not set"}</span>
          <span className="text-ink-700/50">Email</span><span className="text-ink-900 font-medium">{siteConfig.email}</span>
          <span className="text-ink-700/50">Address</span><span className="text-ink-900 font-medium">{siteConfig.address}</span>
        </div>
      </div>
    </div>
  );
}
