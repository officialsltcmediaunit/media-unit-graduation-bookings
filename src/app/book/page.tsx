"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BookingSection } from "@/components/BookingSection";
import { GRADUATION_PACKAGES } from "@/data/graduationData";

function BookingPageInner() {
  const searchParams = useSearchParams();

  const initialPkg = searchParams.get("package");
  const validInitialPkg = GRADUATION_PACKAGES.some((p) => p.id === initialPkg)
    ? (initialPkg as string)
    : "signature-combo";

  const [selectedPackageId, setSelectedPackageId] = useState(validInitialPkg);

  useEffect(() => {
    if (initialPkg && GRADUATION_PACKAGES.some((p) => p.id === initialPkg)) {
      setSelectedPackageId(initialPkg);
    }
  }, [initialPkg]);

  return (
    <BookingSection
      selectedPackageId={selectedPackageId}
      onSelectPackage={setSelectedPackageId}
    />
  );
}

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#050D1E] text-sm text-slate-300">
          Loading studio pass...
        </div>
      }
    >
      <BookingPageInner />
    </Suspense>
  );
}
