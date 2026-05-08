import React from 'react';
import ReactDOM from 'react-dom';
import Welcome from './welcome';
import Student from './Student';

class Stud extends React.Component {
    render() {
        return (
            <div>
                <Welcome name="Vansh" />
                <Student eno="63" name="Vansh" class="MCA" />
            </div>
        );
    }
}

export default Stud;