"use client";

import Image from "next/image";
import { MapPin, Phone, Mail, MessageCircle, Clock, Send } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { FadeIn } from "@/components/ui/FadeIn";
import { BRANCHES } from "@/lib/data";
import { SITE_CONFIG, getWhatsAppLink } from "@/lib/constants";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Get in Touch"
        title={
          <>
            Contact <span className="gradient-text">Us</span>
          </>
        }
        description="Get in touch with our team. We're here to help with orders, product advice, and more."
      />

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <FadeIn direction="left">
              <div className="space-y-6">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-6 rounded-2xl bg-green-50 border border-green-100 hover:shadow-card transition-all group"
                >
                  <div className="p-3 rounded-xl bg-green-500 text-white">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <p className="font-heading font-bold group-hover:text-green-600 transition-colors">WhatsApp</p>
                    <p className="text-gray-600 text-sm">+{SITE_CONFIG.whatsapp}</p>
                  </div>
                </a>

                <a href={`tel:${SITE_CONFIG.phone}`} className="flex items-center gap-4 p-6 rounded-2xl bg-white border border-gray-100 shadow-card hover:shadow-card-hover transition-all group">
                  <div className="p-3 rounded-xl bg-brand-purple text-white">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="font-heading font-bold group-hover:text-brand-purple transition-colors">Phone</p>
                    <p className="text-gray-600 text-sm">{SITE_CONFIG.phone}</p>
                  </div>
                </a>

                <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-4 p-6 rounded-2xl bg-white border border-gray-100 shadow-card hover:shadow-card-hover transition-all group">
                  <div className="p-3 rounded-xl bg-brand-orange text-white">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="font-heading font-bold group-hover:text-brand-orange transition-colors">Email</p>
                    <p className="text-gray-600 text-sm">{SITE_CONFIG.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-6 rounded-2xl bg-white border border-gray-100 shadow-card">
                  <div className="p-3 rounded-xl bg-gray-800 text-white">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="font-heading font-bold">Business Hours</p>
                    <p className="text-gray-600 text-sm">Sat - Thu: 8:00 AM - 9:00 PM</p>
                    <p className="text-gray-500 text-xs">Closed on Fridays</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <form
                className="bg-white rounded-3xl p-8 shadow-card border border-gray-50"
                onSubmit={(e) => e.preventDefault()}
              >
                <h2 className="font-heading font-bold text-2xl mb-6">Send a Message</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20 outline-none" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20 outline-none" placeholder="your@email.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20 outline-none resize-none" placeholder="How can we help?" />
                  </div>
                  <button type="submit" className="btn-primary w-full py-4">
                    <Send size={18} />
                    Send Message
                  </button>
                </div>
              </form>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-light">
        <div className="container-custom">
          <FadeIn className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl">Our Branches</h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {BRANCHES.map((branch, i) => (
              <FadeIn key={branch.id} delay={i * 0.1}>
                <div className="bg-white rounded-3xl overflow-hidden shadow-card">
                  <div className="relative aspect-[16/10]">
                    <Image src={branch.image} alt={branch.name} fill className="object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading font-bold mb-3">{branch.name}</h3>
                    <p className="flex items-start gap-2 text-sm text-gray-600 mb-2">
                      <MapPin size={16} className="text-brand-purple shrink-0 mt-0.5" />
                      {branch.address}
                    </p>
                    <p className="text-sm text-gray-500">{branch.hours}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="h-96 relative">
        <iframe
          title="Abaal Care Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.5!2d45.318!3d2.047!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMsKwMDInNDguOCJOIDQ1wrAxOScwNC44IkU!5e0!3m2!1sen!2s!4v1"
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
