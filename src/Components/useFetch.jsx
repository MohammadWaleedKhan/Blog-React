import { useEffect, useState } from "react"


const useFetch = (url) => {
    const [data, setData] = useState(null)
    const [isPending, setIsPending] = useState(true)
    const [error, setError] = useState(null)
    const [reloadFlag, setReloadFlag] = useState(0)

    const refetch = () => setReloadFlag(prev => prev + 1);


    useEffect(() => {
        fetch(url)
            .then(res => {
                if(!res.ok){
                    throw Error('Error Lelo');
                }
                return res.json();
            })
            .then(data => {
                setData(data)
                setIsPending(false);
                setError(null);
            })
            .catch(err => {
                setIsPending(false);
                setError(err.message);
            })
    }, [url, reloadFlag]);

    return {data, isPending, error, refetch}

} 

export default useFetch;