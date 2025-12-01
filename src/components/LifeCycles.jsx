import  React, { useState, useEffect } from 'react'
import { use } from 'react'

function LifeCycles () { 
    const [count, setCount] = useState(0)
    const [name, setName] = useState('ppx')

    // 模拟 componentDidMount 和 componentDidUpdate
    // 每次点击都会触发 useEffect 打印
    useEffect(() => {
        console.log('发送了一个请求');
    })

    // 只在组件加载完成时执行一次 模拟 didMount
    useEffect(() => {
        console.log('加载完成');
    },[])
    
    // 只在 count 变化时 触发更新
    useEffect(() => {
        console.log('count 变化了');
    },[count])

    // 模拟 didUnmount 
    useEffect(() => { 

        let timerId = setInterval(() => { 
            console.log(Date.now());
        },1000)
        return () => {
            console.log('组件卸载了'); //卸载还是会继续打印 

            window.clearInterval(timerId) // 卸载时清除定时器后 不会再继续打印
        }
     })

    function clickHandler () { 
        setCount(count + 1)
        setName('hhh')
    }

    return (
        <button onClick={clickHandler}>
            Clicked {count} times
            Name is {name}
        </button>
    )
}


export default LifeCycles