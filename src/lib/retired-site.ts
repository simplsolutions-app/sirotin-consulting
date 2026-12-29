// The public AutomateMeJay website is retired and forwards to jasonsirotin.com.
// This app must keep running: it sends the monthly invoice. The invoice scheduler calls
// sirotin-consulting.onrender.com/api/internal/invoices/run, which is never forwarded,
// because only the public domains below are, and never the paths in KEEP.
const NEW_SITE = "https://www.jasonsirotin.com";
const HOSTS = new Set(["automatemejay.com", "www.automatemejay.com", "aimejay.com", "www.aimejay.com"]);
const KEEP = ["/api", "/admin", "/auth", "/portal", "/sign-in", "/sow", "/legal", "/guarantee", "/robots.txt"];
const MOVED: Array<[string, string]> = [
  ["/book", "/book-a-call/"],
  ["/contact", "/contact/"],
  ["/start", "/contact/"],
  ["/portfolio", "/companies/"],
  ["/workflow-automation", "/ai-automation/"],
  ["/sitemap.xml", "/sitemap.xml"],
];
const under = (path: string, prefix: string) => path === prefix || path.startsWith(`${prefix}/`);

export function retiredSiteRedirect(host: string | undefined, pathname: string): string | null {
  if (!host || !HOSTS.has(host.toLowerCase()) || KEEP.some((prefix) => under(pathname, prefix))) return null;
  return NEW_SITE + (MOVED.find(([prefix]) => under(pathname, prefix))?.[1] ?? "/ai-consulting/");
}
