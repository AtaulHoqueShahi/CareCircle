import { Suspense } from "react";
import EventDetailsClient from "./EventDetailsClient";

export const instant = false;

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EventDetailsPage({
  params,
}: PageProps) {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#f7faf7]">
          <p className="font-semibold text-emerald-800">
            Loading event...
          </p>
        </main>
      }
    >
      <EventDetailsClient id={id} />
    </Suspense>
  );
}