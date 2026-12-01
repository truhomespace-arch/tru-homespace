import type { Metadata } from "next";
import ServiceDetailView from "@/components/ServiceDetailView";
import { getServiceBySlug } from "@/lib/services-data";

const service = getServiceBySlug("interior-design");

export const metadata: Metadata = {
  title: service.title,
  description: service.subtitle,
};

export default function InteriorDesignPage() {
  return <ServiceDetailView service={service} />;
}
