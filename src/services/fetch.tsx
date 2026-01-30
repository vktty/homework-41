const apiKey = '3dcb628606a4aa5e5f3cb2e9d21fee6f';

export const fetchPost = async () => {
    try {
        const result = await fetch(`https://api.themoviedb.org/3/search/movie?&include_adult=false&language=en-US&page=1&query=avatar&api_key=${apiKey}`)
        if (!result.ok) throw new Error('Failed to fetch');
        const data = await result.json()

        return new Promise((resolve, reject) => {
            if (Math.random() < 0.2) {
                reject(new Error('An error ocured while fetching'))
            }
            setTimeout(() => {
                resolve(data)
            }, 1500)
        }
        )
    } catch (error: any) {
        new Error(`An error ocured: ${error.message}`)
    }
}