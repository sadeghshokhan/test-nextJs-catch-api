
    interface IGetArticle {
        id?:string
        title?:string
        descripton?:string
    }

function Article({title , descripton , id}:IGetArticle) {
    return (
        <div className='shadow p-4'>
            <h2>{title}</h2>
            <p>{descripton}</p>
        </div>
    )
}

export default Article