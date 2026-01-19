import React from "react";

// Initial Student Data
const studlist = [
  {
    slno: 1,
    name: "stud1",
    usn: "rvce1",
    tmarks: 150,
  },
  {
    slno: 2,
    name: "stud2",
    usn: "rvce2",
    tmarks: 145,
  }
];

// Row Component
class StudentRow extends React.Component {
  render() {
    const studl = this.props.stdli;
    return (
      <tr>
        <td>{studl.slno}</td>
        <td>{studl.name}</td>
        <td>{studl.usn}</td>
        <td>{studl.tmarks}</td>
      </tr>
    );
  }
}

// Table Component
class StudentsTable extends React.Component {
  render() {
    const studrows = this.props.studlist.map(studli =>
      <StudentRow key={studli.slno} stdli={studli} />
    );

    return (
      <table border="1" align="center">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Student Name</th>
            <th>USN</th>
            <th>Total Marks</th>
          </tr>
        </thead>
        <tbody>
          {studrows}
        </tbody>
      </table>
    );
  }
}

// Form Component
class StudentAddSubmit extends React.Component {
  constructor() {
    super();
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleSubmit(e) {
    e.preventDefault();
    const form = document.forms.studAdd;

    const studli = {
      name: form.name.value,
      usn: form.usn.value,
      tmarks: form.tmarks.value,
    };

    this.props.CreateStudentAdd(studli);
    form.reset();
  }

  render() {
    return (
      <form name="studAdd" onSubmit={this.handleSubmit} align="center">
        <input type="text" name="name" placeholder="Name" required />
        <input type="text" name="usn" placeholder="USN" required />
        <input type="number" name="tmarks" placeholder="Total Marks" required />
        <button>Add</button>
      </form>
    );
  }
}

// Main Component
class StudentListTable extends React.Component {
  constructor() {
    super();
    this.state = { newStudList: [] };
    this.CreateStudentAdd = this.CreateStudentAdd.bind(this);
  }

  componentDidMount() {
    setTimeout(() => {
      this.setState({ newStudList: studlist });
    }, 1000);
  }

  CreateStudentAdd(studli) {
    studli.slno = this.state.newStudList.length + 1;
    this.setState({
      newStudList: [...this.state.newStudList, studli]
    });
  }

  render() {
    return (
      <React.Fragment>
        <h2 align="center">Student Registration Portal</h2>
        <StudentsTable studlist={this.state.newStudList} />
        <br />
        <StudentAddSubmit CreateStudentAdd={this.CreateStudentAdd} />
      </React.Fragment>
    );
  }
}

export default StudentListTable;
