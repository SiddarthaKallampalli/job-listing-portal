import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Context } from "../../main";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthorized } = useContext(Context);
  const navigateTo = useNavigate();
  useEffect(() => {
    try {
      axios
        .get("http://localhost:5000/api/v1/job/getall", {
          withCredentials: true,
        })
          .then((res) => {
            setJobs(res.data || {});
            setLoading(false);
          }).catch(()=>setLoading(false));
    } catch (error) {
      console.log(error);
    }
  }, []);
  if (!isAuthorized) {
    navigateTo("/");
  }

  return (
    <section className="jobs page">
      <div className="container">
        <h1>All Available Jobs</h1>

        {loading ? (
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:18}}>
            <div className="skeleton" style={{height:140}} />
            <div className="skeleton" style={{height:140}} />
            <div className="skeleton" style={{height:140}} />
          </div>
        ) : (
          <div className="jobs-grid" style={{marginTop:18}}>
            {jobs.jobs && jobs.jobs.length > 0 ? (
              jobs.jobs.map((element) => (
                <article key={element._id} className="card job-card">
                  <div>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                      <div style={{fontWeight:700,fontSize:16}}>{element.title}</div>
                      <div className="muted">{element.country}</div>
                    </div>
                    <div className="muted" style={{marginTop:6}}>{element.category}</div>
                  </div>
                  <div style={{marginTop:'auto',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <Link to={`/job/${element._id}`} className="btn btn-ghost">View</Link>
                    <button className="btn btn-primary" onClick={()=>navigateTo(`/job/${element._id}`)}>Apply</button>
                  </div>
                </article>
              ))
            ) : (
              <div className="card">
                <p className="muted">No jobs found. Try adjusting filters or check back later.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Jobs;
