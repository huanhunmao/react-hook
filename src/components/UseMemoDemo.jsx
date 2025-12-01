import React, { useState, memo, useMemo  } from "react";

// function Child ({ userInfo }) {
//     console.log('Child render ...', userInfo);

//     return <div>
//         <p>This is Child {userInfo.name} { userInfo.age}</p>
//     </div>
// }

const  Child = memo(({ userInfo }) => {
    console.log('Child render ...', userInfo);

    return <div>
        <p>This is Child {userInfo.name} { userInfo.age}</p>
    </div>
})

function App () {
    console.log('Parent render ...');

    const [count, setCount] = useState(0)
    const [name, setName] = useState('ppx')

    // const userInfo = { name, age: 18 }
    const userInfo = useMemo(() => {
        return { name, age: 18 }
    },[name])
    

    return <>
        count is {count}
        <button onClick={ () => setCount(count + 1) }>更新count</button>
        <Child userInfo={ userInfo } />
    </>
}

export default App