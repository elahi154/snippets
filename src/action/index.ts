'use server'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation';


export const saveSnippet = async(id:number, code:string)=>{
    await prisma.snippet.update({
        where:{
            id
        },
        data:{
            code,
        }
    });
    redirect(`/snippet/${id}`)
}
export async function deleteSnippet(formData: FormData) {
    const id = parseInt(formData.get('id') as string, 10);
    if (isNaN(id)) {
      throw new Error('Invalid snippet ID');
    }
  
    // Perform your Prisma delete operation
    await prisma.snippet.delete({
      where: {
        id,
      },
    });
    redirect('/')

}