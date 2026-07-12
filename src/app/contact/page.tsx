import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";
import { siteConfig } from "@/lib/realestate/config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with our team.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-5xl gap-12 px-5 pb-24 pt-28 sm:px-8 sm:pt-32 md:grid-cols-2">
      <div>
        <p className="label">Get in touch</p>
        <h1 className="font-display mt-2 text-4xl sm:text-5xl">
          Contact {siteConfig.name}
        </h1>
        <p className="mt-3 leading-relaxed text-neutral-600">
          Buying, selling, or letting — tell us what you&apos;re looking for and
          the right specialist will call you back within one business day.
        </p>
        <dl className="mt-6 space-y-3 text-sm">
          <div>
            <dt className="text-neutral-400">Office hours</dt>
            <dd className="font-medium">Mon–Sat, 9:30 AM – 7:00 PM</dd>
          </div>
          <div>
            <dt className="text-neutral-400">Phone</dt>
            <dd className="font-medium">+91 22 4000 1234</dd>
          </div>
          <div>
            <dt className="text-neutral-400">Email</dt>
            <dd className="font-medium">hello@primeestates.example</dd>
          </div>
        </dl>
      </div>
      <InquiryForm heading="Send us a message" />
    </div>
  );
}
