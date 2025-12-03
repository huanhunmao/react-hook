import { useState, useEffect } from "react"


function useMousePosition () {
    const [x, setX] = useState(0)
    const [y, setY] = useState(0) 

    function mouseMoveHandler (event) {
        setX(event.clientX)
        setY(event.clientY)
    }

    useEffect(() => {
        document.body.addEventListener('mousemove', mouseMoveHandler)

        // 解绑事件
        return () => document.body.removeEventListener('mousemove', mouseMoveHandler)
    },[])

    return [x, y]
}

export default useMousePosition