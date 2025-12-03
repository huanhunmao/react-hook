import { useState } from 'react'
import ClickCounter from './components/ClickCounter'
import ClickCounterClass from './components/ClickCounterClass'
import LifeCycles from './components/LifeCycles'
import FriendStatus from './components/FriendStatus'
import UseRefDemo from './components/UseRefDemo'
import UseContextDemo from './components/UseContextDemo'
import UseReducerDemo from './components/UseReducerDemo'
import UseMemoDemo from './components/UseMemoDemo'
import UseCallbackDemo from './components/UseCallbackDemo'
import CustomHookUsage from './components/CustomHookUsage'
import UseStateTrap from './components/UseStateTrap'
import UseEffectChangeState from './components/UseEffectChangeState'


function App() {
    const [flag, setFlag] = useState(true)
    const [id, setId] = useState(1)

  return (
      <>
          <button onClick={() => setFlag(!flag)}>set flag false</button>
          <button onClick={() => setId(id + 1)}>set id +1</button>
          {/* <ClickCounter /> */}
          {/* <ClickCounterClass/> */}
          {/* {flag && <LifeCycles/>} */}
          {/* <FriendStatus friendId={id}/> */}
          {/* <UseRefDemo/> */}
          {/* <UseContextDemo/> */}
          {/* <UseReducerDemo/> */}
          {/* <UseMemoDemo/> */}
          {/* <UseCallbackDemo/> */}
          {flag && <CustomHookUsage/>}
          {/* <UseStateTrap/> */}
          {/* { flag && <UseEffectChangeState/> } */}
    </>
  )
}

export default App
