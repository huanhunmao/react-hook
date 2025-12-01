import  React, { useState } from 'react'

function ClickCounter () { 
    // useState 返回一个数组，数组的第一个元素是状态的当前值，第二个元素是更新状态的函数
    // 通过数组解构赋值的语法，获取这两个元素
    // 它是最基础的 Hook，可以让函数组件拥有自己的状态
    const [count, setCount] = useState(0)
    const [name, setName] = useState('ppx')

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


export default ClickCounter