import React {useState, useEffect} from 'react'

const Post = () => {
     const [data, setdata] = useState(null);
     useEffect(()=> {
        fetch('http://localhost:5000/app/api/data')
            .then(response => response.json())
            .then(data => setdata(data))
            .catch(error => console.error('Error fetching data:', error));
     }, []);
  return (
    <div>
      {data ? (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  )
}

export default Post
