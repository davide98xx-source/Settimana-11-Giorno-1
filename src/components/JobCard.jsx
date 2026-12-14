import { useDispatch, useSelector } from "react-redux";
import { addFavourite } from "../redux/slices/favouritesSlice";

function JobCard({ job }) {
  const dispatch = useDispatch();
  const isFavourite = useSelector((state) =>
    state.favourites.list.some((fav) => fav._id === job._id)
  );

  return (
    <div className="job-card">
      <div>
        <h3>{job.title}</h3>
        <p className="company">{job.company_name}</p>
        <p className="meta">
          {job.category} · {job.candidate_required_location}
        </p>
        <a href={job.url} target="_blank" rel="noreferrer">Vedi offerta</a>
      </div>
      <button
        onClick={() => dispatch(addFavourite(job))}
        disabled={isFavourite}
      >
        {isFavourite ? "Nei preferiti" : "Salva nei preferiti"}
      </button>
    </div>
  );
}

export default JobCard;