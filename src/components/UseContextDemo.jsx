import React, { useContext } from 'react';

const themes = {
    light: {
        foreground: '#000000',
        background: '#eeeeee'
    },
    dark: {
        foreground: '#ffffff',
        background: '#222222'
    }
}


const ThemeContext = React.createContext(themes.light);

function ThemedButton () { 
    const theme = useContext(ThemeContext)

    return (
        <button style={{background: theme.background, foreground: theme.foreground}}>hello theme</button>
    )
}

// 故意多弄一层 区别 使用 props 层层传递主题
function Toolbar () { 
    return <ThemedButton />
}

function App () {
    return (
        <ThemeContext.Provider value={themes.dark}>
            <Toolbar />
        </ThemeContext.Provider>
    )
}

export default App;