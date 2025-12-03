import { useState, useEffect } from 'react';
import axios from 'axios';

function useAxios (url, config = {}) { 
    const [loading, setLoading] = useState(false) 
    const [data, setData] = useState()
    const [error, setError] = useState()

    useEffect(() => {
        // 利用 axios 发送网络请求
        setLoading(true)
        axios.get(url,config)
            .then(res => setData(res))
            .catch(err => setError(err))
            .finally(() => setLoading(false))
    }, [url, config]) // 不应该在 依赖中写入 引用类型 容易引发多次循环请求,都是用 Object.is / === 做浅比较
    
    return [loading, data, error]
}

export default useAxios;