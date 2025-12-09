import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ARTICLES } from '@/lib/data';
import { Calendar, ChevronLeft } from 'lucide-react';

export function generateStaticParams() {
    return ARTICLES.map((article) => ({
        slug: article.slug,
    }));
}

export default async function ArticleDetail({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const article = ARTICLES.find((a) => a.slug === resolvedParams.slug);

    if (!article) {
        notFound();
    }

    return (
        <article className="min-h-screen bg-white">
            {/* Hero Header */}
            <div className="relative h-[50vh] w-full">
                <div className="absolute inset-0">
                    <img
                        src={article.thumbnail}
                        alt={article.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
                </div>

                <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-4">
                    <div className="max-w-4xl mx-auto space-y-4">
                        <Link
                            href="/artikel"
                            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors text-sm font-medium tracking-wide uppercase"
                        >
                            <ChevronLeft className="w-4 h-4" /> Kembali ke Artikel
                        </Link>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                            {article.title}
                        </h1>
                        <div className="flex items-center justify-center gap-2 text-coffee-gold font-medium">
                            <Calendar className="w-5 h-5" />
                            <time>{article.date}</time>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-3xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
                <div
                    className="prose prose-lg prose-brown mx-auto first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-coffee-brown first-letter:mr-1 first-letter:float-left"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />

                <div className="mt-16 pt-8 border-t border-gray-100">
                    <p className="text-gray-500 italic text-center">
                        Terima kasih telah membaca. Bagikan artikel ini jika bermanfaat bagi Anda.
                    </p>
                </div>
            </div>
        </article>
    );
}
