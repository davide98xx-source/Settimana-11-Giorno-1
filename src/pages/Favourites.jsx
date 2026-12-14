import { useDispatch, useSelector } from "react-redux";
import { removeFavourite } from "../redux/slices/favouritesSlice";

function Favourites() {
  const dispatch = useDispatch();
  const favourites = useSelector((state) => state.favourites.list);

  return (
    <section>
      <h2>Preferiti</h2>

      {favourites.length === 0 && <p>Non hai ancora salvato nessun lavoro.</p>}

      <div className="job-list">
        {favourites.map((job) => (
          <div key={job._id} className="job-card">
            <div>
              <h3 className="company-name">{job.company_name}</h3>
              <p>{job.title}</p>
            </div>
            <button
              className="delete-btn"
              onClick={() => dispatch(removeFavourite(job._id))}
            >
              Elimina
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Favourites;