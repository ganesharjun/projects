import React, { Component } from 'react'

export default class LifeCycleMethods extends Component {

    //1. Mounting Phase//  /* Mounting Phase = Initial Rendering*/

    constructor() {
        console.log('constructor');
        super();
        this.state ={
            count:0
        }
    }                                             
    static getDerivedStateFromProps(){            /* this method getDerivedStateFromProps() is available in mounting phase and it is executed before render() method and after constructor. (Only In Mounting Method)*/
        console.log("getderivedstatefromprops in mounting phase");  
        return null;
    }
    componentDidMount(){                          /* this method componentDidMount() is available in mounting phase and it is executed after render method() method and after constructor and after getDerivedStateFromProps() method. (Only In Mounting Method)*/
        console.log("componentdidmount");
        
    }
    increment = () => {
        this.setState({
            count : this.state.count +1
        })
        console.log("Update Phase Started");
        
    }

    //2. Update Phase//   /* Update Phase = After State Update*//

    static getDerivedStateFromProps(){            /* this method getDerivedStateFromProps() is available in update phase too and it is executed before render() method. It Is The First method In Update Phase. (Only In Mounting Method)*/
        console.log("getderivedstatefromprops in update phase");  
        return null;
    }
    shouldComponentUpdate(){                    
        console.log("shouldcomponentupdate");    /* This method is executed before render() method. This method returns Boolean value, true means render() method is executed. and false means render() method is not executed. (Only In Update Method)*/
        
        return true;
    }
    getSnapshotBeforeUpdate(PreProps, PreState){        /* This method is executed before render() method. In this method we Can See PreState(Previous Value). (Only In Update Method)*/
        console.log("get snapshot before update "+PreState.count); 
        return null;
    }
    componentDidUpdate(){                               /* This method is executed after render() method. In this method we Can See UpdatedState(Updated Value). (Only In Update Method)*/
        console.log("component did update" +" "+ this.state.count);
        
    }
  render() {
    return (
      <div className='container p-5'>
            <h2>Counter : {this.state.count}</h2>
            <button onClick={this.increment}>Add</button>
      </div>
    )
  }
}
