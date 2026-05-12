import {useEffect, useState} from "react";

export default function About() {
    const [loading,setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 1500);
    }, []);

    return (
        <div style={{padding: 20}}>
            <h1>About Page</h1>

            {loading
                ? <p>Loading...</p>
                : <p>Done loading</p>}
        </div>
    );
}