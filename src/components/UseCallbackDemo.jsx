import React, { useState, memo, useMemo, useCallback  } from "react";

const  Child = memo(({ userInfo, onChange }) => {
    console.log('Child render ...', userInfo);

    return <div>
        <p>This is Child {userInfo.name} {userInfo.age}</p>
        <input onChange={ onChange } />
    </div>
})

function App () {
    console.log('Parent render ...');

    const [count, setCount] = useState(0)
    const [name, setName] = useState('ppx')

    // const userInfo = { name, age: 18 }
    const userInfo = useMemo(() => {
        return { name, age: 18 }
    }, [name])
    
    // function onChange (e) { 
    //     console.log(e.target.value);
    // }

    const onChange = useCallback((e) => {
        console.log(e.target.value);
    }, [])
    

    return <>
        count is {count}
        <button onClick={ () => setCount(count + 1) }>更新count</button>
        <Child userInfo={userInfo} onChange={ onChange } />
    </>
}

export default App