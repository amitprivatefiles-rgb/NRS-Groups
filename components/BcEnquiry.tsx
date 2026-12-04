"use client";

import { useEffect, useState } from "react";
import { presetHash } from "@/lib/businessCentre";
import { options } from "@/lib/content";
import ContactForm from "./ContactForms";


export default function BcEnquiry() {
  const [preset, setPreset] = useState<string | undefined>();
  useEffect(() => {
    const read = () => {
      const t = options.workspaceEnquiry.find((x) => `#${presetHash(x)}` === window.location.hash);
      if (t) {
        setPreset(t);
        document.getElementById("bc-enquire")?.scrollIntoView({ behavior: "smooth" });
      }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  return <ContactForm kind="workspace" preset={preset} />;
}
