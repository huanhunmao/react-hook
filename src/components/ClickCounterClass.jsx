import React from "react";

class ClickCounterClass extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0,
            name:'ppx'
        };

        this.clickHandler  = this.clickHandler.bind(this)
    }

    render () {
        return (
            <button onClick={this.clickHandler}>
                点击了 {this.state.count} 次
                名称为{this.state.name}
        </button>
    )
    }

    clickHandler () {
        this.setState({
            count: this.state.count + 1,
            name: 'hhh'
        })
    }

}
 
export default ClickCounterClass;