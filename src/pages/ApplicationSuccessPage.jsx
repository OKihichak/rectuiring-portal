import MainLayout from "../layouts/MainLayout";

const ApplicationSuccessPage = () => {
  return (
    <MainLayout>
      <main className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-10 rounded-xl border text-center">
          <h1 className="text-4xl font-bold mb-4">
            Application Submitted
          </h1>

          <p className="text-slate-600">
            Thank you for your application.
            Our team will review your profile and contact you if there is a match.
          </p>
        </div>
      </main>
    </MainLayout>
  );
};

export default ApplicationSuccessPage;