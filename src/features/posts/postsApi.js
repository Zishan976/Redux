export const getPosts = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');

    console.log('response', response);

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('data', data);

    return data;
}
