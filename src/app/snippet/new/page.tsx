import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { prisma } from '@/lib/prisma';
import { Label } from '@radix-ui/react-label';
import { redirect } from 'next/navigation';
import React from 'react';

const SnippetNew = () => {
    async function createSnippet(formData:FormData){
        "use server"
        const title=formData.get("title") as string;
        const code = formData.get("code") as string;

        const snippet = await prisma.snippet.create({
            data:{
                title,
                code,
            }
        })
        console.log("created snippet", snippet);
        redirect('/')
    }
    

  return (
    <form action= {createSnippet}className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md space-y-6">
      {/* Title Input */}
      <div>
        <Label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          Title
        </Label>
        <Input
          type="text"
          name="title"
          id="title"
          placeholder="Enter your snippet title"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Code Textarea */}
      <div>
        <Label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
          Code
        </Label>
        <Textarea
          name="code"
          id="code"
          placeholder="Paste your code snippet here"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Submit Button */}
      <div className="text-right">
        <Button
          type="submit"
          className="px-6 py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 mt-4"
        >
          Save Snippet
        </Button>
      </div>
    </form>
  );
};

export default SnippetNew;
