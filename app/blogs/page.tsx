import Article from '@/components/Article'
import Container from '@/components/Container'

async function Blogs() {

    interface IGetArticle {
        id: number
        title: string
        descripton: string
    }

    const result = await fetch("http://localhost:3001/article", {
        cache: "force-cache"
    });
    const data = await result.json() as IGetArticle[]


    return (
        <Container>
            <div className='grid grid-cols-4 gab-8 py-16'>
                {data.map((item) => (
                    <Article key={item.id} {...item} />
                ))}
            </div>
        </Container>
    )
}

export default Blogs