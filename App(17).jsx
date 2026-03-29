import React from 'react';
import ReactDOM from 'react-dom';
class MyApp extends React.Component{
  
 constructor(props) {
    super(props);

    this.ageRef = React.createRef();
};
 }
  mysubmit = () =>{
    const age = this.ageRef.current.value;
    if(age >= 18){
    alert("Login Successful");
    } else alert("Not Eligible to login");
}
  
render() {
return (
<form>
<div className = "form-group">
    <label> Age </label>
    <input type = "number" id="age"
    ref={this.ageRef}
    placeholder = "Enter your Age" />
</div>

</form>

);

}

}
export default MyApp
