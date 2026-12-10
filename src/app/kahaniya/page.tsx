import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import PageHeader from '@/components/layout/PageHeader'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/motion/Reveal'
import StoriesGrid from '@/components/stories/StoriesGrid'
import StoriesPagination from '@/components/stories/StoriesPagination'
import StoriesSummary from '@/components/stories/StoriesSummary'
import { listStories, getStorySummary } from '@/lib/reviews/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Kahaniya',
  description:
    'Real stories and reviews from MusaafirCo travellers, with photos from the trails they walked.',
}

const PAGE_SIZE = 12

interface KahaniyaPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

function parsePage(raw: string | string[] | undefined): number {
  const value = Number.parseInt(Array.isArray(raw) ? raw[0] : (raw ?? ''), 10)
  return Number.isFinite(value) && value > 0 ? value : 1
}

async function loadStories(page: number) {
  try {
    const [result, summary] = await Promise.all([
      listStories({ page, pageSize: PAGE_SIZE }),
      getStorySummary(),
    ])
    return { result, summary, failed: false }
  } catch {
    return {
      failed: true,
      result: { stories: [], total: 0, page: 1, pageCount: 0 },
      summary: { average: null, count: 0 },
    }
  }
}

export default async function KahaniyaPage({ searchParams }: KahaniyaPageProps) {
  const requested = parsePage((await searchParams).page)
  const { result, summary, failed } = await loadStories(requested)

  if (result.pageCount > 0 && requested > result.pageCount) {
    redirect(result.pageCount === 1 ? '/kahaniya' : `/kahaniya?page=${result.pageCount}`)
  }

  return (
    <>
      <PageHeader label="Kahaniya" title="Stories from the trail" />
      <section className="bg-sand pt-8 pb-section md:pt-12">
        <Container>
          {summary.average !== null && summary.count > 0 && (
            <div className="mb-8 md:mb-12">
              <StoriesSummary average={summary.average} count={summary.count} />
            </div>
          )}

          {result.stories.length > 0 ? (
            <>
              <StoriesGrid stories={result.stories} />
              <StoriesPagination page={result.page} pageCount={result.pageCount} />
            </>
          ) : failed ? (
            <Reveal variant="up">
              <div role="alert" className="mx-auto max-w-xl rounded-3xl bg-white px-6 py-12 text-center shadow-soft sm:px-10">
                <p className="text-fluid-lead text-stone">
                  Couldn&rsquo;t load stories right now. Please try again.
                </p>
                <div className="mt-8 flex justify-center">
                  <Button href="/kahaniya" size="lg">
                    Try again
                  </Button>
                </div>
              </div>
            </Reveal>
          ) : (
            <Reveal variant="up">
              <div className="mx-auto max-w-xl rounded-3xl bg-white px-6 py-12 text-center shadow-soft sm:px-10">
                <h2 className="font-display text-fluid-h3 font-bold text-forest">
                  No stories yet
                </h2>
                <p className="mt-3 text-fluid-lead text-stone">
                  Our travellers are still out on the trail. Join a trip and yours could be the
                  first story here.
                </p>
                <div className="mt-8 flex justify-center">
                  <Button href="/trips" size="lg">
                    Browse trips
                  </Button>
                </div>
              </div>
            </Reveal>
          )}
        </Container>
      </section>
    </>
  )
}
