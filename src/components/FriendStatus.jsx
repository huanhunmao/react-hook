import React, {useState, useEffect} from "react";

function FriendStatus ({friendId}) { 
    const [status, setStatus] = useState(false)

    // 特别注意
    // props 变化时 会重新执行函数组件的函数体
    // 返回的函数会在 下次 useEffect 执行前调用
    useEffect(() => {
        console.log(`开始监听好友${friendId}的状态`);

        return () => {
            console.log(`停止监听好友${friendId}的状态`);
        }
    })

    return <div>
        好友{friendId}在线状态:{status.toString()}
    </div>
}

export default FriendStatus;