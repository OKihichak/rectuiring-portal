import { useParams } from "react-router-dom";
import { jobs } from "../../constants";
import MainLayout from "../layouts/MainLayout";
import ApplicationForm from "../components/ApplicationForm";

const ApplyPage = () => {
  const { slug } = useParams();

  const job = jobs.find(
    (job) => job.slug === slug
  );

  if (!job) {
    return (
      <MainLayout>
        <div className="max-w-6xl mx-auto py-20">
          Job not found
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <main className="bg-slate-50 min-h-screen py-16">
        <section className="max-w-4xl mx-auto px-6">

          <h1 className="text-4xl font-bold mb-4">
            Apply for {job.title}
          </h1>

          <p className="text-slate-600 mb-10">
            Fill out the form below.
          </p>

          <ApplicationForm />

        </section>
      </main>
    </MainLayout>
  );
};

export default ApplyPage;