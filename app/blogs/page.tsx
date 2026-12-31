import Article from '@/components/Article'
import Container from '@/components/Container'
import Link from 'next/link'
import { Suspense } from 'react'

interface IGetArticle {
    id: string
    title: string
    description: string
}

async function BlogsList() {
    const result = await fetch('http://localhost:3001/article', {
        cache: 'no-store'
    })

    if (!result.ok) {
        throw new Error('Failed to fetch blogs')
    }

    const data = await result.json() as IGetArticle[]

    return (
        <Container>
            <div className="grid grid-cols-4 gap-8 py-16">
                {data.map((item) => (
                    <Link href={`/blogs/${item.id}`} key={item.id}>
                        <Article {...item} />
                    </Link>
                ))}
            </div>
        </Container>
    )
}

export default function Blogs() {
    return (
        <Suspense fallback={
            <Container>
                <div className="py-16">
                    در حال دریافت مقالات...
                </div>
            </Container>
        }>
            <BlogsList />
        </Suspense>
    )
}