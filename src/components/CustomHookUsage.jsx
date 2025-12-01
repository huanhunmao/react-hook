import React from "react";
import useAxios from "../customHooks/useAxios";

function App () {
    const url = 'http://localhost:5174'
    // 数组解构 和常规 hook 使用一致
    const [loading, data, error] = useAxios(url)
    
    if (loading) return <div>loading ...</div>
    
    return error ? <div>{JSON.stringify(error)}</div> :
        <div>{JSON.stringify(data) }</div>
}

export default App