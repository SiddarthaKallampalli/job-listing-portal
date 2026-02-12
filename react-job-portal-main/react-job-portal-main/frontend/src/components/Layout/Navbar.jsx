import React, { useContext, useState } from "react";
import { Context } from "../../main";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai"; // Import the close icon

const Navbar = () => {
  const [show, setShow] = useState(false);
  const { isAuthorized, setIsAuthorized, user } = useContext(Context);
  const navigateTo = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/v1/user/logout",
        {
          withCredentials: true,
        }
      );
      toast.success(response.data.message);
      setIsAuthorized(false);
      navigateTo("/login");
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message || "Request failed"), setIsAuthorized(true);
    }
  };

  return (
    <nav className={isAuthorized ? "site-nav navbarShow" : "site-nav navbarHide"} aria-label="Main navigation">
      <div className="container nav-inner">
        <div className="brand">
          <img src="/careerconnect-white.png" alt="CareerConnect logo" />
        </div>

        <div className="nav-links" role="navigation" aria-hidden={show ? "false" : "true"}>
          <a href="/" onClick={() => setShow(false)}>Home</a>
          <Link to={'/job/getall'} onClick={() => setShow(false)}>All Jobs</Link>
          <Link to={'/applications/me'} onClick={() => setShow(false)}>
            {user && user.role === 'Employer' ? "Applicant's Applications" : 'My Applications'}
          </Link>
          {user && user.role === 'Employer' ? (
            <>
              <Link to={'/job/post'} onClick={() => setShow(false)}>Post Job</Link>
              <Link to={'/job/me'} onClick={() => setShow(false)}>Your Jobs</Link>
            </>
          ) : null}
        </div>

        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <button className="btn btn-primary hidden-mobile" onClick={() => navigateTo('/job/post')}>Post Job</button>
          <button className="btn btn-ghost" onClick={handleLogout}>Logout</button>

          <button
            className="hamburger-btn"
            aria-expanded={show}
            aria-label={show ? 'Close menu' : 'Open menu'}
            onClick={() => setShow(!show)}
          >
            {show ? <AiOutlineClose /> : <GiHamburgerMenu />}
          </button>
        </div>

      </div>

      {/* Mobile menu */}
      {show && (
        <div className="container" style={{paddingTop:12,paddingBottom:18}}>
          <div className="card glass">
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              <Link to={'/'} onClick={() => setShow(false)}>Home</Link>
              <Link to={'/job/getall'} onClick={() => setShow(false)}>All Jobs</Link>
              <Link to={'/applications/me'} onClick={() => setShow(false)}>{user && user.role === 'Employer' ? "Applicant's Applications" : 'My Applications'}</Link>
              {user && user.role === 'Employer' ? (
                <>
                  <Link to={'/job/post'} onClick={() => setShow(false)}>Post Job</Link>
                  <Link to={'/job/me'} onClick={() => setShow(false)}>Your Jobs</Link>
                </>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
