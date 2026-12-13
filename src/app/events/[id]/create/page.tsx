
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Image as ImageIcon,
  Type,
  FileText,
  HeartHandshake,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const categories = [
  "Donation",
  "Education",
  "Plantation",
  "Health",
  "Cleanup",
  "Other",
];

function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function CreateEventPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Donation");
  const [image, setImage] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const today = getTodayDate();

    if (!date || date <= today) {
      setError("Please select a future event date.");
      return;
    }

    if (
      !title.trim() ||
      !description.trim() ||
      !location.trim() ||
      !image.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    setSuccess(true);
  };

  return (
    <main className="min-h-screen bg-[#f7faf7]">
      {/* HERO */}
      <section className="bg-[#073d2b] px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-200 hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to Events
          </Link>

          <div className="mt-9 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
            <HeartHandshake size={30} />
          </div>

          <p className="mt-6 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[3px] text-emerald-300">
            <Sparkles size={15} />
            Create Something Meaningful
          </p>

          <h1 className="mt-4 text-3xl font-black text-white sm:text-5xl">
            Create a Community Event
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-emerald-100/75 sm:text-base">
            Bring people together, inspire kindness and make a positive
            difference in your community.
          </p>
        </div>
      </section>

      {/* FORM */}
      <section className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
        <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-emerald-100 pb-6">
            <p className="text-xs font-extrabold uppercase tracking-[3px] text-emerald-600">
              Event Information
            </p>

            <h2 className="mt-3 text-2xl font-black text-emerald-950">
              Tell us about your event
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Fill in the information below to create your community event.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-7">
            {/* TITLE */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-950">
                <Type size={17} className="text-emerald-600" />
                Event Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your event title"
                maxLength={100}
                required
                className="w-full rounded-xl border border-emerald-100 bg-[#fbfdfb] px-4 py-4 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              />
            </div>

            {/* DESCRIPTION */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-950">
                <FileText size={17} className="text-emerald-600" />
                Event Description
              </label>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your event and its purpose..."
                rows={5}
                maxLength={2000}
                required
                className="w-full resize-none rounded-xl border border-emerald-100 bg-[#fbfdfb] px-4 py-4 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              />

              <p className="mt-2 text-right text-xs text-slate-400">
                {description.length}/2000
              </p>
            </div>

            {/* CATEGORY */}
            <div>
              <label className="mb-2 block text-sm font-bold text-emerald-950">
                Event Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-emerald-100 bg-[#fbfdfb] px-4 py-4 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* IMAGE */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-950">
                <ImageIcon size={17} className="text-emerald-600" />
                Event Image URL
              </label>

              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://example.com/event-image.jpg"
                required
                className="w-full rounded-xl border border-emerald-100 bg-[#fbfdfb] px-4 py-4 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              />
            </div>

            {/* LOCATION */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-950">
                <MapPin size={17} className="text-emerald-600" />
                Event Location
              </label>

              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter event location"
                required
                className="w-full rounded-xl border border-emerald-100 bg-[#fbfdfb] px-4 py-4 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              />
            </div>

            {/* DATE */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-950">
                <CalendarDays size={17} className="text-emerald-600" />
                Event Date
              </label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full rounded-xl border border-emerald-100 bg-[#fbfdfb] px-4 py-4 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              />
            </div>

            {/* ERROR */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            {/* SUCCESS */}
            {success && (
              <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
                <CheckCircle2 size={20} className="shrink-0" />
                <div>
                  Demo form submitted successfully!
                  <p className="mt-1 text-xs text-emerald-700">
                    Database integration is not connected yet.
                  </p>
                </div>
              </div>
            )}

            {/* BUTTONS */}
            <div className="flex flex-col gap-3 border-t border-emerald-100 pt-7 sm:flex-row">
              <button
                type="submit"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-6 py-4 text-sm font-extrabold text-white transition hover:bg-emerald-700"
              >
                <HeartHandshake size={19} />
                Create Event
              </button>

              <button
                type="button"
                onClick={() => router.push("/events")}
                className="rounded-xl border border-emerald-200 px-7 py-4 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-slate-400">
          Every small initiative can create a big change. Thank you for
          making a difference!
        </p>
      </section>
    </main>
  );
}
