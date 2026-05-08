import React from 'react';
import ReactDOM from 'react-dom';


class Student extends React.Component {
    render() {
        return (
            <div>
                <table border="1">
                    <tr>
                        <th>Enrollment No.</th>
                    <th>Student Name</th>
                    <th>Student's Class</th>
                </tr>
                <tr>
                    <td>{this.props.eno}</td>
                    <td>{this.props.name}</td>
                    <td>{this.props.class}</td>
                </tr>
            </table>
        </div>
    );
}
}


export default Student;