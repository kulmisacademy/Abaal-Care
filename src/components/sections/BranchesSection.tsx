"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BRANCHES } from "@/lib/data";

export function BranchesSection() {
  return (
    <section id="branches" className="section-padding bg-surface-light relative">
      <div className="absolute inset-0 mesh-gradient opacity-40" />
      <div className="container-custom relative z-10">
        <SectionHeader
          label="Our Locations"
          title={
            <>
              Visit Our <span className="gradient-text">Branches</span>
            </>
          }
          description="Find us at convenient locations across Somalia. Walk in or order online."
        />

        <StaggerContainer className="grid md:grid-cols-3 gap-7">
          {BRANCHES.map((branch) => (
            <StaggerItem key={branch.id}>
              <div className="card-premium card-hover group">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={branch.image} alt={branch.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-heading font-bold text-lg text-white">{branch.name}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-3.5 text-sm text-gray-500">
                    <li className="flex items-start gap-3">
                      <MapPin size={16} className="text-brand-purple shrink-0 mt-0.5" />
                      {branch.address}
                    </li>
                    <li className="flex items-center gap-3">
                      <Phone size={16} className="text-brand-purple shrink-0" />
                      <a href={`tel:${branch.phone}`} className="hover:text-brand-orange transition-colors font-medium">
                        {branch.phone}
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <Clock size={16} className="text-brand-purple shrink-0" />
                      {branch.hours}
                    </li>
                  </ul>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="text-center mt-14">
          <Link href="/contact" className="btn-primary group">
            Contact Us
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
