import React, {useRef, useEffect} from 'react';

function UseRefDemo () {
    const btnRef = useRef(null)

    useEffect(() => {
        console.log('btnRef', btnRef.current); // 可以拿到按钮的DOM元素
    })

    return <>
        <button ref={btnRef}>点击我</button>
    </>
}

export default UseRefDemo;