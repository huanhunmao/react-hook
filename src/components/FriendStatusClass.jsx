import react from 'react';

class FriendStatusClass extends react.Component { 
    constructor(props) { 
        super(props);
        this.state = {
            isOnline: false
        };
    }

    render () {
        return (
            <div>好友 {this.props.friendId} 在线状态：{ this.state.isOnline }</div>
        )
    }

    componentDidMount () { 
        console.log(`开始监听${this.props.friendId}的在线状态`);
    }

    componentWillUnmount () { 
        console.log(`停止监听${this.props.friendId}的在线状态`);
    }

    componentDidUpdate (prevProps, prevState) {
        if (prevProps.friendId !== this.props.friendId) {
            console.log(`好友从${prevProps.friendId}变为${this.props.friendId}`);
        }
    }
}

export default FriendStatusClass;