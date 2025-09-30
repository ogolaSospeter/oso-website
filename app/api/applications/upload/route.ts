import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Buffer } from 'buffer';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const allowedMimeTypes = [
  //Allow .pdf, .doc, and .docx files
  'application/pdf',
  'application/msword', // .doc
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    const name = formData.get('name')?.toString().replace(/\s+/g, '-') || 'upload';

    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

      // ✅ Check file type
      if (!allowedMimeTypes.includes(file.type)) {
        return NextResponse.json(
          { error: 'Only PDF or Word documents are allowed (PDF, DOC, DOCX)' },
          { status: 400 }
        );
      }
  
      // ✅ Check file size
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: 'File size exceeds 5MB limit' },
          { status: 400 }
        );
      }

    const ext = file.name.split('.').pop();
    const filename = `${name}-${Date.now()}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { data, error } = await supabase.storage
    .from(process.env.SUPABASE_BUCKET_NAME!)
    .upload(filename, buffer, {
      contentType: file.type,
      upsert: false,
    });
  
  if (error) {
    console.error('Supabase upload error:', error);
    return NextResponse.json({ error: 'Supabase upload failed on error: ' + error.message }, { status: 500 });
  }
  
  // ✅ Create a signed URL with a 10-year expiry
  const { data: signedUrlData, error: signedUrlError } = await supabase.storage
    .from(process.env.SUPABASE_BUCKET_NAME!)
    .createSignedUrl(filename, 315569520); // 10 years in seconds
  
  if (signedUrlError) {
    console.error('Signed URL generation failed:', signedUrlError);
    return NextResponse.json({ error: 'Failed to generate signed URL' }, { status: 500 });
  }
  
  return NextResponse.json({ url: signedUrlData.signedUrl }, { status: 200 });
  } catch (err: any) {
    console.error('Unexpected error:', err.message);
    return NextResponse.json({ error: 'Unexpected error occurred: ' + err.message }, { status: 500 });
  } 
} 



// import { NextRequest, NextResponse } from 'next/server';
// import { createClient } from '@supabase/supabase-js';
// import { Buffer } from 'buffer';

// // Required for Supabase client on server
// const supabase = createClient(
//   process.env.NEXT_PUBLIC_SUPABASE_URL!,
//   process.env.SUPABASE_SERVICE_ROLE_KEY!
// );

// export async function POST(req: NextRequest) {
//   try {
//     const formData = await req.formData();
//     const file = formData.get('file') as File;
//     const name = formData.get('name')?.toString().replace(/\s+/g, '-') || 'upload';

//     if (!file || typeof file === 'string') {
//       return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
//     }

//     const ext = file.name.split('.').pop();
//     const filename = `${name}-${Date.now()}.${ext}`;
//     const buffer = Buffer.from(await file.arrayBuffer());

//     const { data, error } = await supabase.storage
//       .from(process.env.SUPABASE_BUCKET_NAME!)
//       .upload(filename, buffer, {
//         contentType: file.type,
//         upsert: false, // avoid overwriting files
//       });
//     console.error('Supabase upload data:', data);

//     if (error) {
//       console.error('Supabase upload error:', error.message);
//       return NextResponse.json({ error: 'Supabase upload failed' }, { status: 500 });
//     }

//     const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/sign/${process.env.SUPABASE_BUCKET_NAME}/${filename}`;
//     return NextResponse.json({ url }, { status: 200 });
//   } catch (err: any) {
//     console.error('Unexpected error:', err.message);
//     return NextResponse.json({ error: 'Unexpected error occurred' }, { status: 500 });
//   }
// }
