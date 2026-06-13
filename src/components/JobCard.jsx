import { Link } from "react-router-dom";

const JobCard = ({ job }) => {
  return (
    <article
      className="
        bg-white
        border
        border-slate-200
        rounded-lg
        overflow-hidden
      "
    >
      <div className="p-8">
        <Link to={`/jobs/${job.slug}`}>
          <h2
            className="
              text-3xl
              font-bold
              text-blue-700
              hover:text-blue-800
              mb-4
            "
          >
            {job.title}
          </h2>
        </Link>

        <div
          className="
            flex
            gap-6
            text-slate-600
            text-sm
            mb-6
          "
        >
          <span>{job.city}</span>

          <span>{job.category}</span>

          <span>{job.employmentType}</span>
        </div>

        <p
          className="
            text-slate-700
            leading-8
            max-w-4xl
          "
        >
          {job.description}
        </p>
      </div>

      <div
        className="
          border-t
          border-slate-200
          px-8
          py-6
        "
      >
        <Link
          to={`/jobs/${job.slug}`}
          className="
            text-blue-700
            font-medium
            hover:text-blue-800
          "
        >
          Read More →
        </Link>
      </div>
    </article>
  );
};

export default JobCard;