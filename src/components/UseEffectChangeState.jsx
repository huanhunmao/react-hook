import React from "react";
import { useState, useEffect } from "react";

function UseEffectChangeState () {
    const [count, setCount] = useState(0)
    
    useEffect(() => {
        console.log('useEffect...', count);

        // 定时任务
        const timer = setInterval(() => {
            console.log('setInterval...', count);
            setCount(count + 1)
        }, 1000)
        
        // 清除定时任务 
        return () => clearInterval(timer)
    })

    // 依赖为 [] re-render 不会重新执行 effect 函数. 只相当于 didMount 执行一次
    // 没有依赖时  re-render 会重新执行 effect 函数 相当于  didMount 和 didUpdate

    return <div>
        count: {count}
    </div>
}

export default UseEffectChangeState