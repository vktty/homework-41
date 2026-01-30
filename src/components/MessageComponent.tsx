import { use } from "react"
interface Post {
    id: number;
    title: string;
    overview: string;
}
interface Message {
    promise: Promise<any>
}

export const MessageComponent = ({ promise }: Message) => {
    const messages: any = use(promise)
    const message = messages.results.slice(0, 9).map((post: Post) =>
        <div key={post.id} className='movie'>
            <div className='movie__title'>{post.title}</div>
            <p className='movie__description'>{post.overview}</p>
        </div>
    )
    return (
        <>
            <h3>Movies</h3>
            <div className='container'>
                {message}
            </div>
        </>
    )
}
