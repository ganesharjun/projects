// import React, { Component } from 'react'

// export default class HooksStateExample extends Component {
//     constructor(){
//         super();
//         this.state = {
//             count: 0
//         }
//     }
//     add(){
//         this.setState({
//             count : this.state.count+1
//         })
//     }
//   render() {
//     return (
//       <div className='container p-5'>
//         <h2>Counter : {this.state.count}</h2>
//         <button onClick={() => this.add()}>Update State</button>
//       </div>
//     )
//   }
// }


import React, { useState } from 'react'

const HooksStateExample = () => {
  const [count,setCount] = useState(0)
  return (
    <div className='container p-5'>
        <h2>Counter : {count}</h2>
        <button onClick={() =>setCount(count+1)}>Add</button>
    </div>
  )
}

export default HooksStateExample