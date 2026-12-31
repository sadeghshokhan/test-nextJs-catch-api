
import Container from '@/components/Container'
import { Suspense } from 'react'

interface IArticleProps {
    params: Promise<{ id: string }>
}

interface IArticle {
    id: string
    title: string
    description: string
}

async function ArticleContent({ params }: IArticleProps) {

    // دریافت params داخل کامپوننت فرزند
    const { id } = await params

    const response = await fetch(`http://localhost:3001/article/${id}`)

    if (!response.ok) {
        throw new Error('Failed to fetch article')
    }

    const data = await response.json() as IArticle

    return (
        <Container>
            <h2 className="text-lg font-bold my-4">
                {data.title}
            </h2>
            <p>{data.description}</p>
        </Container>
    )
}

function Articles(props: IArticleProps) {

    return (
        <Suspense fallback={<p>Loading article...</p>}>
            <ArticleContent params={props.params} />
        </Suspense>
    )
}

export default Articles
