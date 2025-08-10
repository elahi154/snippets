import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function Home() {
  const snippets = await prisma.snippet.findMany();

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <h1 className="font-extrabold text-4xl text-gray-800 mb-8">Home</h1>

      {/* Snippets Section Header */}
      <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-md mb-6">
        <h1 className="text-2xl font-semibold text-gray-700">Snippets</h1>
        <Link href="/snippet/new">
          <Button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            New
          </Button>
        </Link>
      </div>

      {/* Snippets List */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-1 md:grid-cols-1">
        {snippets.map((snippet) => (
          <div
            key={snippet.id}
            className="bg-white p-4 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <h2 className="text-lg font-semibold text-gray-800 mb-2 truncate">
              {snippet.title}
            </h2>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">
              {snippet.code}
            </p>
            <Link href={`/snippet/${snippet.id}`}>
              <Button
                variant="link"
                className="text-blue-500 hover:underline focus:outline-none"
              >
                View Snippet
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
