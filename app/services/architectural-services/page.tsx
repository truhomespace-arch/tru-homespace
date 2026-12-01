import type { Metadata } from "next";
import ServiceDetailView from "@/components/ServiceDetailView";
import { getServiceBySlug } from "@/lib/services-data";

const service = getServiceBySlug("architectural-services");

export const metadata: Metadata = {
  title: service.title,
  description: service.subtitle,
};

export default function ArchitecturalServicesPage() {
  return <ServiceDetailView service={service} />;
}
