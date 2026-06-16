import { useState } from "react";
import JobCard from "../components/JobCard";
import JobFilters from "../components/JobFilters";
import MainLayout from "../layouts/MainLayout";
import { jobs } from "../../constants";



const HomePage = () => {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");

  const cities = [...new Set(jobs.map((job) => job.city))];

  const categories = [
    ...new Set(jobs.map((job) => job.category)),
  ];

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCity =
      !city || job.city === city;

    const matchesCategory =
      !category || job.category === category;

    return (
      matchesSearch &&
      matchesCity &&
      matchesCategory
    );
  });

  return (
    <MainLayout>
      <main className="min-h-screen bg-slate-50">
        <section className="max-w-6xl mx-auto px-8 py-16">
          <div className="mb-12">
            <h1 className="text-5xl font-bold text-slate-900 mb-4">
              Open Positions
            </h1>

            <p className="text-slate-600">
              Find your next career opportunity.
            </p>
          </div>

          <JobFilters
            search={search}
            setSearch={setSearch}
            city={city}
            setCity={setCity}
            category={category}
            setCategory={setCategory}
            cities={cities}
            categories={categories}
          />

          <p className="text-slate-500 mb-6">
            {filteredJobs.length} position
            {filteredJobs.length !== 1 ? "s" : ""} found
          </p>

          <div className="flex flex-col gap-8">
            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
              />
            ))}
          </div>
        </section>
      </main>
    </MainLayout>
  );
};

export default HomePage;