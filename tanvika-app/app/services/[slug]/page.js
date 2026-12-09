import { Suspense } from "react";
import ManagedServiceClient from "./managed-service-client";

async function ManagedServiceContent({ params }) {
  const { slug } = await params;
  return <ManagedServiceClient slug={slug} />;
}

export default function ManagedServicePage({ params }) {
  return (
    <Suspense fallback={<p role="status" className="px-5 py-24 text-center text-sm text-slate-500">Loading service...</p>}>
      <ManagedServiceContent params={params} />
    </Suspense>
  );
}
