import React from "react";
import Dashboard from "./components/Dashboard";
import Employees from "./components/Emplyees";
import {
  it_emp,
  hr_emp,
  finance_emp,
  marcket_emp,
} from "./data/employees_data";

class App extends React.Component {
  constructor() {
    super();

    this.state = {
      it_data: true,
      hr_data: true,
      finance_data: true,
      marcketing_data: true,
    };
  }
  it_btn = () => {
    this.setState({
      it_data: true,
      hr_data: false,
      finance_data: false,
      marcketing_data: false,
    });
  };
  hr_btn = () => {
    this.setState({
      it_data: false,
      hr_data: true,
      finance_data: false,
      marcketing_data: false,
    });
  };
  finance_btn = () => {
    this.setState({
      it_data: false,
      hr_data: false,
      finance_data: true,
      marcketing_data: false,
    });
  };
  marcket_btn = () => {
    this.setState({
      it_data: false,
      hr_data: false,
      finance_data: false,
      marcketing_data: true,
    });
  };
  all_btn = () => {
    this.setState({
      it_data: true,
      hr_data: true,
      finance_data: true,
      marcketing_data: true,
    });
  };

  render() {
    return (
      <>
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <Dashboard />
            </div>
            <div className="col-md-12 text-center">
              <button
                className="btn btn-danger btn-lg m-2"
                onClick={() => this.all_btn()}
              >
                ALL EMPLOYEE
              </button>
              <button
                className="btn btn-danger btn-lg m-2"
                onClick={() => this.it_btn()}
              >
                IT EMPLOYEE
              </button>
              <button
                className="btn btn-danger btn-lg m-2"
                onClick={() => this.hr_btn()}
              >
                HR EMPLOYEE
              </button>
              <button
                className="btn btn-danger btn-lg m-2"
                onClick={() => this.finance_btn()}
              >
                FIANACE EMPLOYEE
              </button>
              <button
                className="btn btn-danger btn-lg m-2"
                onClick={() => this.marcket_btn()}
              >
                MARCKETING EMPLOYEE
              </button>
            </div>
            <div className="col-md-12">
              <div className="row">
                {this.state.it_data
                  ? it_emp.map((val, index, array) => {
                      return (
                        <div className="col-md-4 mb-3">
                          <Employees
                            id={val.id}
                            name={val.name}
                            age={val.age}
                            department={val.department}
                            designation={val.designation}
                            salary={val.salary}
                            location={val.location}
                          />
                        </div>
                      );
                    })
                  : null}
                {this.state.hr_data
                  ? hr_emp.map((val, index, array) => {
                      return (
                        <div className="col-md-4 mb-3">
                          <Employees
                            id={val.id}
                            name={val.name}
                            age={val.age}
                            department={val.department}
                            designation={val.designation}
                            salary={val.salary}
                            location={val.location}
                          />
                        </div>
                      );
                    })
                  : null}
                {this.state.finance_data
                  ? finance_emp.map((val, index, array) => {
                      return (
                        <div className="col-md-4 mb-3">
                          <Employees
                            id={val.id}
                            name={val.name}
                            age={val.age}
                            department={val.department}
                            designation={val.designation}
                            salary={val.salary}
                            location={val.location}
                          />
                        </div>
                      );
                    })
                  : null}
                {this.state.marcketing_data
                  ? marcket_emp.map((val, index, array) => {
                      return (
                        <div className="col-md-4 mb-3">
                          <Employees
                            id={val.id}
                            name={val.name}
                            age={val.age}
                            department={val.department}
                            designation={val.designation}
                            salary={val.salary}
                            location={val.location}
                          />
                        </div>
                      );
                    })
                  : null}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default App;
