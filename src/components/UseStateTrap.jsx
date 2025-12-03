import React, { useState } from "react";

function Child ({ userInfo }) {
    // render 初始化 state
    // re-render 只是恢复初始化 state 值， 不会设置新的 state，新的只能用 setState 来更新修改
    const [name, setName] = useState(userInfo.name)
    
    return <div>
        {/* 父组件更新 此处 props 会更新  */}
        <p>Child, props name: {userInfo.name}</p>
        {/* 这个 state 值不会更新  */}
        <p>Child, state name: { name }</p> 
    </div>
}

function App () {
    const [name, setName] = useState('ppx')
    const userInfo = { name }

    return <div>
        Parent click <button onClick={() => setName('hahahaha')}></button>

        <Child userInfo={userInfo} />
    </div>
}

export default App