import React from 'react';
import EditSnippetForm from '@/components/ui/editSnippetForm';
import { prisma } from '@/lib/prisma';

const editSnippet = async ({ params }: { params: Promise<{ id: string }> }) => {
  const id = parseInt((await params).id);
  const snippet = await prisma.snippet.findUnique({
    where: {
      id,
    },
  });

  if (!snippet)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <h1 className="text-3xl font-bold text-red-500">Snippet not found</h1>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen shadow-md rounded-lg">
      {/* Page Header */}
      <div className="text-center mb-8">
        <h1 className="font-extrabold text-4xl text-gray-800">Edit Snippet</h1>
        <p className="text-gray-600 mt-2">
          Make changes to your snippet and save your updates below.
        </p>
      </div>

      {/* Edit Form */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <EditSnippetForm snippet={snippet} />
      </div>
    </div>
  );
};

export default editSnippet;
