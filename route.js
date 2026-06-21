// app/api/pages/route.js
// POST: creates a new LoveVerse page.
// Expects multipart/form-data so photo files and the song file can be
// uploaded directly (per the "I will manually upload photo and song"
// requirement). Text fields are sent alongside the files in the same form.

import { NextResponse } from 'next/server';
import { nanoid } from 'nanoid';
import { supabaseAdmin } from '../../../lib/supabaseAdmin';
import { getSiteUrl } from '../../../lib/siteUrl';

export const runtime = 'nodejs';

function slugify(name) {
  return (
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'page'
  );
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const admin = supabaseAdmin();

    const recipientName = formData.get('recipientName');
    const relationshipType = formData.get('relationshipType');
    const senderName = formData.get('senderName');

    if (!recipientName || !relationshipType || !senderName) {
      return NextResponse.json(
        { error: 'recipientName, relationshipType, and senderName are required.' },
        { status: 400 }
      );
    }

    const slug = `${slugify(recipientName)}-${nanoid(6)}`;

    // ---- Upload photos ----
    const photoFiles = formData.getAll('photos'); // File[]
    const captions = formData.getAll('photoCaptions'); // string[] (same order)
    const photos = [];

    for (let i = 0; i < photoFiles.length; i++) {
      const file = photoFiles[i];
      if (!file || typeof file === 'string' || file.size === 0) continue;

      const ext = (file.name?.split('.').pop() || 'jpg').toLowerCase();
      const path = `${slug}/photo-${i}-${nanoid(6)}.${ext}`;
      const arrayBuffer = await file.arrayBuffer();

      const { error: uploadError } = await admin.storage
        .from('media')
        .upload(path, Buffer.from(arrayBuffer), {
          contentType: file.type || 'image/jpeg',
          upsert: false,
        });

      if (uploadError) {
        console.error('Photo upload failed:', uploadError);
        continue;
      }

      const { data: publicUrlData } = admin.storage.from('media').getPublicUrl(path);
      photos.push({ url: publicUrlData.publicUrl, caption: captions[i] || '' });
    }

    // ---- Upload song ----
    let songUrl = null;
    const songFile = formData.get('song');
    if (songFile && typeof songFile !== 'string' && songFile.size > 0) {
      const ext = (songFile.name?.split('.').pop() || 'mp3').toLowerCase();
      const path = `${slug}/song-${nanoid(6)}.${ext}`;
      const arrayBuffer = await songFile.arrayBuffer();

      const { error: songUploadError } = await admin.storage
        .from('media')
        .upload(path, Buffer.from(arrayBuffer), {
          contentType: songFile.type || 'audio/mpeg',
          upsert: false,
        });

      if (!songUploadError) {
        const { data: publicUrlData } = admin.storage.from('media').getPublicUrl(path);
        songUrl = publicUrlData.publicUrl;
      } else {
        console.error('Song upload failed:', songUploadError);
      }
    }

    // ---- Parse timeline (sent as JSON string) ----
    let timeline = [];
    try {
      const raw = formData.get('timeline');
      if (raw) timeline = JSON.parse(raw);
    } catch {
      timeline = [];
    }

    const row = {
      slug,
      recipient_name: recipientName,
      relationship_type: relationshipType,
      sender_name: senderName,
      nickname: formData.get('nickname') || null,
      description: formData.get('description') || null,
      hero_message: formData.get('heroMessage') || null,
      about_description: formData.get('aboutDescription') || null,
      timeline,
      letter_text: formData.get('letterText') || null,
      special_date: formData.get('specialDate') || null,
      mood_question_override: formData.get('moodQuestion') || null,
      photos,
      song_url: songUrl,
      song_title: formData.get('songTitle') || null,
      song_artist: formData.get('songArtist') || null,
      theme_override: formData.get('themeOverride') || null,
    };

    const { data, error } = await admin.from('pages').insert(row).select().single();

    if (error) {
      console.error('Insert failed:', error);
      return NextResponse.json({ error: 'Could not save page.' }, { status: 500 });
    }

    const siteUrl = getSiteUrl();
    return NextResponse.json({
      slug: data.slug,
      url: `${siteUrl}/p/${data.slug}`,
    });
  } catch (err) {
    console.error('Unhandled error creating page:', err);
    return NextResponse.json({ error: 'Unexpected server error.' }, { status: 500 });
  }
}
