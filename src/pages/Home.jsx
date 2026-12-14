import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobs, clearJobs } from "../redux/slices/jobsSlice";
import JobCard from "../components/JobCard";

function Home() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.jobs);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const trimmed = query.trim();

    if (!trimmed) {
      dispatch(clearJobs());
      return;
    }

    // debounce: aspetta 400ms dopo l'ultima lettera digitata
    const timer = setTimeout(() => {
      dispatch(fetchJobs(trimmed));
    }, 400);

    return () => clearTimeout(timer);
  }, [query, dispatch]);

  return (
    <section>
      <h2>Cerca</h2>
      <input
        type="text"
        className="search-bar"
        placeholder="Scrivi il nome di un'azienda..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {status === "loading" && <p>Caricamento...</p>}
      {status === "failed" && <p className="error">{error}</p>}
      {status === "succeeded" && list.length === 0 && (
        <p>Nessun lavoro trovato per questa azienda.</p>
      )}

      <div className="job-list">
        {list.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>
    </section>
  );
}

export default Home;