import { ShieldCheck, Truck, MessageCircle, Award } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const ITEMS = [
  {
    icon: ShieldCheck,
    title: "100% Authentic",
    desc: "Genuine imported brands",
    color: "from-brand-purple/15 to-brand-purple/5",
    iconColor: "text-brand-purple bg-brand-purple/10",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    desc: "Across Mogadishu",
    color: "from-brand-orange/15 to-brand-orange/5",
    iconColor: "text-brand-orange bg-brand-orange/10",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Order",
    desc: "Fast & easy ordering",
    color: "from-emerald-500/15 to-emerald-500/5",
    iconColor: "text-emerald-600 bg-emerald-500/10",
  },
  {
    icon: Award,
    title: "Expert Advice",
    desc: "We help you choose",
    color: "from-blue-500/15 to-blue-500/5",
    iconColor: "text-blue-600 bg-blue-500/10",
  },
];

export function HomeTrustBar() {
  return (
    <section className="py-8 md:py-10">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className={`relative rounded-2xl p-4 md:p-5 bg-gradient-to-br ${item.color} border border-white shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300`}
            >
              <div className={`inline-flex p-2.5 rounded-xl ${item.iconColor} mb-3`}>
                <item.icon size={20} />
              </div>
              <h3 className="font-heading font-bold text-sm md:text-base text-surface-dark">{item.title}</h3>
              <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 text-sm">
          <span className="text-gray-400">Call us anytime</span>
          <a
            href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
            className="font-bold text-brand-purple hover:text-brand-orange transition-colors"
          >
            {SITE_CONFIG.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
