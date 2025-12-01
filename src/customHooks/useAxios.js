import { useState, useEffect } from 'react';
import axios from 'axios';

function useAxios (url, options = {}) { 
    const [loading, setLoading] = useState(false) 
    const [data, setData] = useState()
    const [error, setError] = useState()

    useEffect(() => {
        // 利用 axios 发送网络请求
        setLoading(true)
        axios.get(url)
            .then(res => setData(res))
            .catch(err => setError(err))
            .finally(() => setLoading(false))
    }, [url])
    
    return [loading, data, error]
}

export default useAxios;