
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Users,
  HeartHandshake,
  Leaf,
  GraduationCap,
  HandHeart,
  Search,
  Sparkles,
  ShieldCheck,
  Clock,
} from "lucide-react";

// Temporary event data.
// Later we will fetch the latest 6 upcoming events from MongoDB.
const events = [
  {
    id: "1",
    title: "Winter Clothes Distribution",
    category: "Donation",
    location: "Mirpur 10, Dhaka",
    date: "December 18, 2026",
    day: "18",
    month: "DEC",
    volunteers: 42,
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=900",
    description:
      "Help distribute warm clothes and winter essentials to families in need.",
  },
  {
    id: "2",
    title: "Blanket Distribution Drive",
    category: "Donation",
    location: "Mohammadpur, Dhaka",
    date: "December 21, 2026",
    day: "21",
    month: "DEC",
    volunteers: 35,
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900",
    description:
      "Bring warmth to elderly people and families during winter.",
  },
  {
    id: "3",
    title: "Education for Every Child",
    category: "Education",
    location: "Tejgaon, Dhaka",
    date: "December 24, 2026",
    day: "24",
    month: "DEC",
    volunteers: 28,
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900",
    description:
      "Support children's education with books and learning materials.",
  },
  {
    id: "4",
    title: "Community Food Distribution",
    category: "Donation",
    location: "Karwan Bazar, Dhaka",
    date: "December 27, 2026",
    day: "27",
    month: "DEC",
    volunteers: 45,
    image:
      "https://images.unsplash.com/photo-1593113630400-ea4288922497?w=900",
    description:
      "Prepare and distribute nutritious meals to people in our community.",
  },
  {
    id: "5",
    title: "Free Health & Hygiene Camp",
    category: "Health",
    location: "Kamrangirchar, Dhaka",
    date: "January 03, 2027",
    day: "03",
    month: "JAN",
    volunteers: 19,
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900",
    description:
      "Support community health awareness and basic health services.",
  },
  {
    id: "6",
    title: "Green Dhaka Tree Plantation",
    category: "Plantation",
    location: "Dhanmondi Lake, Dhaka",
    date: "January 08, 2027",
    day: "08",
    month: "JAN",
    volunteers: 30,
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=900",
    description:
      "Plant native trees and help create a cleaner, greener environment.",
  },
];

const categories = [
  "All",
  "Donation",
  "Education",
  "Plantation",
  "Health",
];

const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800",
    title: "Community Support",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800",
    title: "Tree Plantation",
  },
  {
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
    title: "Education Support",
  },
  {
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800",
    title: "Helping People",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesCategory =
        category === "All" || event.category === category;

      const query = search.toLowerCase().trim();

      const matchesSearch =
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f7faf7] text-[#173528]">

        {/* HERO SECTION */}
        <section id="home" className="px-5 pb-16 pt-10 lg:px-8">
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 overflow-hidden rounded-[32px] bg-[#073d2b] px-7 py-14 sm:px-12 lg:grid-cols-2 lg:px-16 lg:py-20">

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-bold text-emerald-200">
                <Sparkles size={15} />
                A COMMUNITY THAT CARES
              </span>

              <h1 className="mt-7 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                A little of your time.
                <span className="mt-2 block text-emerald-300">
                  A lasting change.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-8 text-emerald-100/80 sm:text-base">
                Great things happen when people come together.
                Discover local events, connect with volunteers
                and make your community a better place.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#events"
                  className="flex items-center gap-3 rounded-xl bg-amber-400 px-6 py-4 text-sm font-extrabold text-emerald-950 transition hover:-translate-y-1 hover:bg-amber-300"
                >
                  Explore Events
                  <ArrowRight size={18} />
                </a>

                <Link
                  href="/create-event"
                  className="rounded-xl border border-white/30 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Start an Event
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-3 text-sm text-emerald-100/80">
                <HeartHandshake className="text-amber-400" size={25} />
                Together we can make a difference.
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1100"
                alt="Community volunteers"
                className="h-[330px] w-full rounded-3xl object-cover shadow-2xl sm:h-[430px]"
              />

              <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white p-5 shadow-xl sm:-left-7">
                <p className="text-xl font-black text-emerald-900">
                  Make an Impact
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  One action at a time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* IMPACT STATISTICS */}
        <section id="impact" className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-2 gap-4 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm lg:grid-cols-4 lg:p-9">
            {[
              ["240+", "Events Organized"],
              ["5.4K+", "Active Volunteers"],
              ["18K+", "Lives Supported"],
              ["15+", "Districts Reached"],
            ].map(([number, label]) => (
              <div key={label} className="py-4 text-center">
                <h2 className="text-3xl font-black text-emerald-800">
                  {number}
                </h2>
                <p className="mt-2 text-xs font-semibold text-slate-500 sm:text-sm">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[3px] text-emerald-600">
              Why CareCircle?
            </span>

            <h2 className="mt-4 text-3xl font-black text-emerald-950 sm:text-4xl">
              Making a Difference Together
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              Everything you need to connect with your community
              and create meaningful change.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: <Search size={26} />,
                title: "Discover Events",
                description:
                  "Find meaningful volunteer opportunities in your local area.",
              },
              {
                icon: <HandHeart size={26} />,
                title: "Join Activities",
                description:
                  "Take part in community initiatives and help those in need.",
              },
              {
                icon: <Users size={26} />,
                title: "Build Community",
                description:
                  "Connect with people who share your passion for helping.",
              },
              {
                icon: <ShieldCheck size={26} />,
                title: "Manage Events",
                description:
                  "Create and manage your own social development events.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-emerald-100 bg-white p-7 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
                  {feature.icon}
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-emerald-950">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* UPCOMING EVENTS */}
        <section id="events" className="bg-[#edf5ef] py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[3px] text-emerald-600">
                  Find Your Purpose
                </span>

                <h2 className="mt-3 text-3xl font-black text-emerald-950 sm:text-4xl">
                  Upcoming Community Events
                </h2>

                <p className="mt-3 text-sm text-slate-500">
                  Be part of something meaningful in your community.
                </p>
              </div>

              <div className="relative w-full md:max-w-xs">
                <Search
                  className="absolute left-4 top-3.5 text-slate-400"
                  size={19}
                />

                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search events or location..."
                  className="w-full rounded-xl border border-emerald-100 bg-white py-3.5 pl-12 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                />
              </div>
            </div>

            {/* CATEGORY FILTER */}
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${
                    category === item
                      ? "bg-emerald-800 text-white"
                      : "border border-emerald-100 bg-white text-slate-600 hover:border-emerald-400"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* EVENT CARDS */}
            <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
                <article
                  key={event.id}
                  className="group overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-[10px] font-extrabold uppercase text-emerald-800 shadow">
                      {event.category}
                    </span>

                    <div className="absolute bottom-4 right-4 rounded-xl bg-white px-3 py-2 text-center shadow-lg">
                      <p className="text-xl font-black text-emerald-900">
                        {event.day}
                      </p>
                      <p className="text-[9px] font-bold text-emerald-600">
                        {event.month}
                      </p>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-extrabold text-emerald-950">
                      {event.title}
                    </h3>

                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                      {event.description}
                    </p>

                    <div className="mt-5 space-y-3 border-b border-emerald-50 pb-5 text-xs text-slate-500">
                      <p className="flex items-center gap-2">
                        <MapPin size={16} className="text-emerald-600" />
                        {event.location}
                      </p>

                      <p className="flex items-center gap-2">
                        <CalendarDays size={16} className="text-emerald-600" />
                        {event.date}
                      </p>

                      <p className="flex items-center gap-2">
                        <Users size={16} className="text-emerald-600" />
                        {event.volunteers} Volunteers
                      </p>
                    </div>

                    <Link
                      href={`/events/${event.id}`}
                      className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-emerald-200 py-3 text-sm font-extrabold text-emerald-800 transition hover:bg-emerald-800 hover:text-white"
                    >
                      View Event
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {filteredEvents.length === 0 && (
              <div className="mt-8 rounded-2xl bg-white p-12 text-center">
                <Search className="mx-auto text-emerald-600" size={35} />
                <h3 className="mt-4 text-xl font-bold text-emerald-950">
                  No Events Found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Try a different search or category.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                  className="mt-5 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-bold text-white"
                >
                  Clear Filters
                </button>
              </div>
            )}

            <div className="mt-10 text-center">
              <Link
                href="/events"
                className="inline-flex items-center gap-3 rounded-xl bg-emerald-800 px-7 py-4 text-sm font-extrabold text-white transition hover:bg-emerald-700"
              >
                View All Events
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[3px] text-emerald-600">
              Simple & Meaningful
            </span>

            <h2 className="mt-4 text-3xl font-black text-emerald-950 sm:text-4xl">
              How CareCircle Works
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              Three simple steps to make a positive difference.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                icon: <Search size={27} />,
                title: "Discover Events",
                description:
                  "Explore local events and find a cause that matters to you.",
              },
              {
                number: "02",
                icon: <HandHeart size={27} />,
                title: "Join & Participate",
                description:
                  "Connect with organizers and participate in social activities.",
              },
              {
                number: "03",
                icon: <Leaf size={27} />,
                title: "Make an Impact",
                description:
                  "Work together to create positive change in your community.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-3xl border border-emerald-100 bg-white p-8 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-800 text-white">
                    {item.icon}
                  </div>

                  <span className="text-4xl font-black text-emerald-100">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-extrabold text-emerald-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* GALLERY */}
        <section className="bg-[#edf5ef] px-5 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">

            <div className="text-center">
              <span className="text-xs font-extrabold uppercase tracking-[3px] text-emerald-600">
                Moments That Matter
              </span>

              <h2 className="mt-4 text-3xl font-black text-emerald-950 sm:text-4xl">
                Our Community Gallery
              </h2>

              <p className="mt-4 text-sm text-slate-500">
                Every small act of kindness tells a beautiful story.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {gallery.map((item) => (
                <div
                  key={item.title}
                  className="group relative h-52 overflow-hidden rounded-2xl sm:h-72"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent" />

                  <h3 className="absolute bottom-5 left-4 text-sm font-extrabold text-white sm:text-lg">
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="px-5 py-20 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-[30px] bg-emerald-900 px-7 py-14 text-center sm:px-12 sm:py-16">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-emerald-950">
              <HeartHandshake size={28} />
            </div>

            <h2 className="mt-6 text-3xl font-black text-white sm:text-4xl">
              Stay Connected With CareCircle
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-emerald-100/80">
              Discover upcoming community activities and stay updated
              on opportunities to make a difference.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-5 py-4 text-sm text-slate-900 outline-none focus:ring-4 focus:ring-amber-300/40"
              />

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-7 py-4 text-sm font-extrabold text-emerald-950 transition hover:bg-amber-300"
              >
                Subscribe
                <ArrowRight size={17} />
              </button>
            </form>

            <p className="mt-4 text-[11px] text-emerald-100/60">
              Newsletter subscription is a visual section for this assignment.
            </p>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
