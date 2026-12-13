
import Link from "next/link";
import ShareButton from "./ShareButton";
export const instant = false;
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Users,
  HeartHandshake,
  Clock,
  CheckCircle2,
} from "lucide-react";

type EventItem = {
  id: string;
  title: string;
  category: string;
  location: string;
  date: string;
  image: string;
  description: string;
  volunteers: number;
};

const events: EventItem[] = [
  {
    id: "1",
    title: "Winter Clothes Distribution",
    category: "Donation",
    location: "Mirpur 10, Dhaka",
    date: "2026-12-18",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1200",
    description:
      "Help distribute warm clothes and winter essentials to families in need during the cold season.",
    volunteers: 42,
  },
  {
    id: "2",
    title: "Blanket Distribution Drive",
    category: "Donation",
    location: "Mohammadpur, Dhaka",
    date: "2026-12-21",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200",
    description:
      "Bring warmth to elderly people and families through our community blanket distribution initiative.",
    volunteers: 35,
  },
  {
    id: "3",
    title: "Education for Every Child",
    category: "Education",
    location: "Tejgaon, Dhaka",
    date: "2026-12-24",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200",
    description:
      "Support children's education by providing books, learning materials and educational activities.",
    volunteers: 28,
  },
  {
    id: "4",
    title: "Community Food Distribution",
    category: "Donation",
    location: "Karwan Bazar, Dhaka",
    date: "2026-12-27",
    image:
      "https://images.unsplash.com/photo-1593113630400-ea4288922497?w=1200",
    description:
      "Prepare and distribute nutritious meals to people who need support in our community.",
    volunteers: 45,
  },
  {
    id: "5",
    title: "Free Health & Hygiene Camp",
    category: "Health",
    location: "Kamrangirchar, Dhaka",
    date: "2027-01-03",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200",
    description:
      "Support community health awareness and provide basic health services to local families.",
    volunteers: 19,
  },
  {
    id: "6",
    title: "Green Dhaka Tree Plantation",
    category: "Plantation",
    location: "Dhanmondi Lake, Dhaka",
    date: "2027-01-08",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200",
    description:
      "Plant native trees and help create a cleaner, greener and healthier environment.",
    volunteers: 30,
  },
];

const formatDate = (date: string) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

export default async function EventDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const event = events.find((item) => item.id === id);

  if (!event) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7faf7] px-5">
        <div className="max-w-md rounded-3xl border border-emerald-100 bg-white p-10 text-center shadow-sm">
          <HeartHandshake
            size={48}
            className="mx-auto text-emerald-700"
          />

          <h1 className="mt-5 text-2xl font-black text-emerald-950">
            Event Not Found
          </h1>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            Sorry, the event you are looking for does not exist.
          </p>

          <Link
            href="/events"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-6 py-3 font-bold text-white transition hover:bg-emerald-700"
          >
            <ArrowLeft size={17} />
            Back to Events
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7faf7]">
      {/* HERO SECTION */}
      <section className="bg-[#073d2b] px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-200 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to Events
          </Link>

          <div className="mt-8 max-w-3xl">
            <span className="rounded-full bg-emerald-400/15 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              {event.category}
            </span>

            <h1 className="mt-6 text-3xl font-black leading-tight text-white sm:text-5xl">
              {event.title}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-emerald-100/75 sm:text-base">
              {event.description}
            </p>
          </div>
        </div>
      </section>

      {/* DETAILS SECTION */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-3 lg:px-8 lg:py-16">
        {/* LEFT CONTENT */}
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm">
            <img
              src={event.image}
              alt={event.title}
              className="h-72 w-full object-cover sm:h-[420px]"
            />

            <div className="p-6 sm:p-9">
              <p className="text-xs font-extrabold uppercase tracking-[3px] text-emerald-600">
                About This Event
              </p>

              <h2 className="mt-3 text-2xl font-black text-emerald-950">
                Make a Difference Together
              </h2>

              <p className="mt-5 text-sm leading-8 text-slate-600">
                {event.description}
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-600">
                Join our community initiative and become part of a positive
                change. Every volunteer contribution matters. Together, we
                can build a stronger and more caring community.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-4">
                  <CheckCircle2 className="shrink-0 text-emerald-700" />

                  <span className="text-sm font-bold text-emerald-900">
                    Community Initiative
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-4">
                  <HeartHandshake className="shrink-0 text-emerald-700" />

                  <span className="text-sm font-bold text-emerald-900">
                    Volunteer Friendly
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <aside className="h-fit rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-[3px] text-emerald-600">
            Event Information
          </p>

          <div className="mt-7 space-y-6">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <CalendarDays size={22} />
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">
                  Event Date
                </p>

                <p className="mt-1 text-sm font-bold text-emerald-950">
                  {formatDate(event.date)}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <MapPin size={22} />
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">
                  Location
                </p>

                <p className="mt-1 text-sm font-bold text-emerald-950">
                  {event.location}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Users size={22} />
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">
                  Volunteers
                </p>

                <p className="mt-1 text-sm font-bold text-emerald-950">
                  {event.volunteers} People Joined
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Clock size={22} />
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">
                  Event Type
                </p>

                <p className="mt-1 text-sm font-bold text-emerald-950">
                  {event.category}
                </p>
              </div>
            </div>
          </div>

          {/* JOIN BUTTON */}
          <div className="mt-8 border-t border-emerald-100 pt-7">
            <Link
              href="/login"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 py-4 text-sm font-extrabold text-white transition hover:bg-emerald-700"
            >
              Join This Event
              <HeartHandshake size={18} />
            </Link>

            <p className="mt-4 text-center text-xs leading-6 text-slate-400">
              Sign in to join this community event.
            </p>

            <ShareButton />
          </div>
        </aside>
      </section>
    </main>
  );
}
