import React from "react";

export default class Dashboard extends React.Component {
  render() {
    return (
      <>
        <div className="col-md-12 text-center">
          <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
              <a className="navbar-brand" href="#">
                EmployeeHub
              </a>
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarText"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon"></span>
              </button>
              <div className="collapse navbar-collapse" id="navbarText">
                <ul className="navbar-nav ms-auto me-auto mb-2 mb-lg-0">
                  <li className="nav-item mx-2">
                    <a className="nav-link active" href="#">
                      IT
                    </a>
                  </li>
                  <li className="nav-item mx-2">
                    <a className="nav-link" href="#Courses">
                      HR
                    </a>
                  </li>
                  <li className="nav-item mx-2">
                    <a className="nav-link" href="#features">
                      FINANCE
                    </a>
                  </li>
                  <li className="nav-item mx-2">
                    <a className="nav-link" href="#Announcements">
                      MARCKETING
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </div>

        <div className=" mb-3">
          <section className="bg-warning py-5 text-center">
            <div className="container">
              <h1 className="display-4 fw-bold">
                Welcome to EmployeeHub Dashboard
              </h1>
              <p className="lead text-muted">
                It contains all details about employees work in this company
              </p>
            </div>
          </section>
        </div>
      </>
    );
  }
}
