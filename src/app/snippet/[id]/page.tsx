import { Button } from '@/components/ui/button';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { deleteSnippet } from '@/action';

const snippetDetailsPage = async ({ params }: { params: { id: string } }) => {
  const id = parseInt(params.id);
  const snippet = await prisma.snippet.findUnique({
    where: {
      id,
    },
  });

  if (!snippet) {
    return <h1 className="text-center text-2xl text-red-500 mt-20">Snippet not found</h1>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen shadow-md rounded-lg">
      {/* Title Section */}
      <div className="text-center mb-8">
        <h1 className="font-extrabold text-4xl text-gray-800">{snippet.title}</h1>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md mb-6">
        <Link href={`/snippet/${snippet.id}/edit`}>
          <Button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            Edit
          </Button>
        </Link>

        <form action={deleteSnippet}>
          <input type="hidden" name="id" value={snippet.id} />
          <Button
            type="submit"
            className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Delete
          </Button>
        </form>
      </div>

      {/* Code Section */}
      <div className="bg-gray-800 text-gray-100 p-6 rounded-lg shadow-md overflow-x-auto">
        <pre>
          <code className="whitespace-pre-wrap">{snippet.code}</code>
        </pre>
      </div>
    </div>
  );
};

export default snippetDetailsPage;
