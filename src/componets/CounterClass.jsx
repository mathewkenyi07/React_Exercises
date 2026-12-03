import { useState } from "react";
import React from "react";

export default class CounterClass extends React.Component{
    constructor(props){
        super(props);
        this.state = {count: 0};
    }

    add = () => {
        this.setState({count:this.state.count+1})
    }

    sub = () => {
        this.setState({count:this.state.count-1})
    }

    reset = () => {
        this.setState({count:0})
    }

render(){
    return (<>
    <h1>Counter using class component</h1>
    <h4>Count:{this.state.count}</h4>
    <button onClick={this.add}>add</button>
    <button onClick={this.sub}>reduce</button>
    <button onClick={this.reset}> reset</button>

    </>)
}
}