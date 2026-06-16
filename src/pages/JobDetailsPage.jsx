import MainLayout from "../layouts/MainLayout";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { jobs } from "../../constants";


const JobDetailsPage = () => {
  const { slug } = useParams();

  const job = jobs.find(
    (job) => job.slug === slug
  );

  if (!job) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          Job not found
        </h1>
      </main>
    );
  }

  return (
    <MainLayout>
      <main className="bg-slate-50 min-h-screen py-16">
        <section className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-xl border border-slate-200 p-10">

            <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
              {job.category}
            </span>

            <h1 className="text-5xl font-bold text-slate-900 mb-4">
              {job.title}
            </h1>

            <div className="flex flex-wrap gap-6 text-slate-600 mb-8">
              <span>{job.city}</span>
              <span>{job.employmentType}</span>
              <span>{job.experienceLevel}</span>
            </div>

            <div className="text-2xl font-semibold text-slate-900 mb-10">
              €{job.salaryMin.toLocaleString()} - €
              {job.salaryMax.toLocaleString()}
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                Description
              </h2>

              <p className="text-slate-700 leading-8">
                {job.description}
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                Responsibilities
              </h2>

              <ul className="space-y-3">
                {job.responsibilities.map((item) => (
                  <li key={item}>
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                Requirements
              </h2>

              <ul className="space-y-3">
                {job.requirements.map((item) => (
                  <li key={item}>
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">
                Benefits
              </h2>

              <ul className="space-y-3">
                {job.benefits.map((item) => (
                  <li key={item}>
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to={`/apply/${job.slug}`}
              className="
    inline-block
    bg-blue-600
    hover:bg-blue-700
    text-white
    px-8
    py-4
    rounded-lg
    font-semibold
    transition
  "
            >
              Apply Now
            </Link>

          </div>
        </section>
      </main>
    </MainLayout>
  );
};

export default JobDetailsPage;