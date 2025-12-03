import React from "react";
import useAxios from "../customHooks/useAxios";
import useMousePosition from '../customHooks/useMousePosition'

function App () {
    const url = 'http://localhost:5174'
    const options = {}
    // 数组解构 和常规 hook 使用一致
    const [loading, data, error] = useAxios(url, options)
    
    if (loading) return <div>loading ...</div>
    
    return error ? <div>{JSON.stringify(error)}</div> :
        <div>{JSON.stringify(data) }</div>

    // const [x, y] = useMousePosition()
    
    // return <div style={{height:'500px', backgroundColor:'#eee'}}>
    //     鼠标位置为 {x} {y}
    // </div>
}

export default App