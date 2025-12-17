import React from 'react'
import sad from './assets/sad.png';
import happy from './assets/happy.png';
class ToggleMode extends React.Component {
 constructor(props) {
 super(props);
 this.state = {pic : happy};
 this.Toggle_Mode = this.Toggle_Mode.bind(this);
 }
 Toggle_Mode() {
 this.setState((prevState)=>{
 if (prevState.pic===sad)
 {
 this.mode="happy"
 return {pic : happy}
 }
 else if (prevState.pic===happy)
 {
 this.mode="sad"
 return {pic :sad}
 }
 })
 }
 render() {
 return (

 <div>

 <h3>This is output of Task2: {this.mode}
</h3>
 <button onClick={this.Toggle_Mode}
 >
 <img src={this.state.pic} style={{width: '40px', height: '40px'}}

 alt=" "/>

 </button>

 </div>
 );
 }
}
export default ToggleMode;