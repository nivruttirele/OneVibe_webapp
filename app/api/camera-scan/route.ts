import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';
import { decodeBinaryToNumber } from '@/lib/gridDecode';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const { image } = await req.json();

    if (!image) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      );
    }

    // Call OpenAI Vision API to decode the 4x4 grid
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Analyze this image containing a 4x4 grid pattern. Each cell is either black (1) or white/blank (0). Read the grid from left to right, top to bottom, and return ONLY a 16-character string of 1s and 0s representing the pattern. No explanation, just the binary string.',
            },
            {
              type: 'image_url',
              image_url: {
                url: image,
              },
            },
          ],
        },
      ],
      max_tokens: 50,
    });

    const bitstring = response.choices[0]?.message?.content?.trim();

    if (!bitstring || !/^[01]{16}$/.test(bitstring)) {
      return NextResponse.json(
        { error: 'Invalid grid pattern detected', bitstring },
        { status: 400 }
      );
    }

    // Convert binary string to number
    const gridId = decodeBinaryToNumber(bitstring);

    // Query Supabase for matching user profile
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('grid_id', gridId)
      .single();

    if (error || !profile) {
      return NextResponse.json(
        { error: 'No profile found for this grid pattern', gridId },
        { status: 404 }
      );
    }

    // Return the profile data
    return NextResponse.json({
      success: true,
      bitstring,
      gridId,
      profile,
    });
  } catch (error: any) {
    console.error('Camera scan error:', error);
    return NextResponse.json(
      { error: 'Failed to process image', details: error.message },
      { status: 500 }
      );
  }
}
