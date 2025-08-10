'use client';

import { Snippet } from '@prisma/client';
import React, { useState } from 'react';
import { Button } from './button';
import Editor from '@monaco-editor/react';
import { saveSnippet } from '@/action';

const EditSnippetForm = ({ snippet }: { snippet: Snippet }) => {
  const [code, setCode] = useState(snippet.code);

  const changeEventHandler = (value: string | undefined) => {
    setCode(value || ""); // Handle undefined value
  };

  const saveSnippetAction = ()=> saveSnippet(snippet.id, code);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <form action={saveSnippetAction}>
        <h1 className="font-bold text-2xl mb-4">Your Code Editor</h1>
        <Button type="submit" className="mb-4">
          Save
        </Button>
      </form>
      <Editor
        height="90vh"
        defaultLanguage="javascript"
        value={code}
        onChange={changeEventHandler}
      />
    </div>
  );
};

export default EditSnippetForm;
