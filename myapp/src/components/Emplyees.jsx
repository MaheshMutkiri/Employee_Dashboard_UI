import React from "react";

export default class Employees extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <>
        <div className="card shadow-lg">
          <div className="card-header bg-dark text-center text-warning">
            ID : {this.props.id}
          </div>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">Name : {this.props.name} </li>
            <li className="list-group-item">Age : {this.props.age} </li>
            <li className="list-group-item">
              Department : {this.props.department}
            </li>
            <li className="list-group-item">
              Designation: {this.props.designation}
            </li>
            <li className="list-group-item">Salary : {this.props.salary}</li>
            <li className="list-group-item">
              Location : {this.props.location}
            </li>
          </ul>
        </div>
      </>
    );
  }
}
