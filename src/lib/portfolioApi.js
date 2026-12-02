import { supabase } from './supabase.js';

export const PORTFOLIO_CATEGORIES = [
  'Residential',
  'Commercial',
  'Healthcare',
  'Hospitality',
  'Retail'
];

export const PORTFOLIO_BUCKET = 'portfolio-images';
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const ALLOWED_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp']);

function ensureSupabase() {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }
  return supabase;
}

export function slugifyProjectTitle(title) {
  return String(title || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function validatePortfolioImageFile(file) {
  if (!file) throw new Error('No file selected.');
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error('Invalid image type. Only JPEG, PNG, and WebP images are allowed.');
  }
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    throw new Error('Invalid file extension. Allowed extensions: .jpg, .jpeg, .png, .webp.');
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new Error('Image exceeds the 5 MB maximum file size.');
  }
}

export function mapDbProjectToUi(row) {
  const gallery = Array.isArray(row.gallery_urls) ? row.gallery_urls : [];
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    featuredImage: row.cover_image_url || gallery[0] || '/images/krti-commercial-office.jpg',
    projectType: row.category,
    category: row.category,
    content: row.description || '',
    isFeatured: Boolean(row.is_featured),
    isPublished: Boolean(row.is_published),
    isConcept: Boolean(row.is_concept),
    projectFields: {
      projecttype: row.category,
      location: row.location || 'India',
      timeline: row.completion_date ? `Completed ${row.completion_date}` : 'Turnkey Execution',
      client: row.is_concept ? 'Concept Showcase' : 'K.R.T.I. Client Project',
      image1: row.cover_image_url || '',
      image2: gallery[0] || '',
      image3: gallery[1] || '',
      image4: gallery[2] || ''
    },
    serviceTypes: [row.category, 'Turnkey']
  };
}

export async function fetchPublishedProjects() {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_published', true)
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false });

  if (error) {
    console.warn('Failed to fetch published projects from Supabase:', error.message);
    return [];
  }
  return (data || []).map(mapDbProjectToUi);
}

export async function fetchPublishedProjectBySlug(slug) {
  if (!supabase || !slug) return null;
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();

  if (error || !data) return null;
  return mapDbProjectToUi(data);
}

export async function fetchAllProjectsAdmin() {
  const client = ensureSupabase();
  const { data, error } = await client
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message || 'Failed to fetch portfolio projects.');
  return data || [];
}

export async function saveProjectAdmin(payload) {
  const client = ensureSupabase();
  const cleanTitle = (payload.title || '').trim();
  const cleanSlug = slugifyProjectTitle(payload.slug || cleanTitle);

  if (cleanTitle.length < 2) {
    throw new Error('Project title must be at least 2 characters.');
  }
  if (!cleanSlug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug)) {
    throw new Error('Slug must contain only lowercase letters, numbers, and hyphens.');
  }
  if (!PORTFOLIO_CATEGORIES.includes(payload.category)) {
    throw new Error('Please select a valid category.');
  }

  const row = {
    title: cleanTitle,
    slug: cleanSlug,
    category: payload.category,
    location: (payload.location || '').trim() || null,
    description: (payload.description || '').trim() || null,
    completion_date: payload.completion_date || null,
    cover_image_url: payload.cover_image_url || null,
    gallery_urls: Array.isArray(payload.gallery_urls) ? payload.gallery_urls.filter(Boolean) : [],
    is_featured: Boolean(payload.is_featured),
    is_published: Boolean(payload.is_published),
    is_concept: Boolean(payload.is_concept)
  };

  if (payload.id) {
    const { data, error } = await client
      .from('projects')
      .update(row)
      .eq('id', payload.id)
      .select()
      .single();
    if (error) throw new Error(error.message || 'Failed to update project.');
    return data;
  }

  const { data, error } = await client
    .from('projects')
    .insert([row])
    .select()
    .single();
  if (error) throw new Error(error.message || 'Failed to create project.');
  return data;
}

export function extractStoragePathFromUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const marker = `/storage/v1/object/public/${PORTFOLIO_BUCKET}/`;
  const idx = url.indexOf(marker);
  if (idx === -1) return null;
  return decodeURIComponent(url.slice(idx + marker.length));
}

export async function deleteProjectAdmin(projectOrId) {
  const client = ensureSupabase();
  const id = typeof projectOrId === 'string' ? projectOrId : projectOrId?.id;
  if (!id) throw new Error('Project ID is required.');

  // Collect any Supabase Storage image paths to prevent orphaned files
  let pathsToRemove = [];
  if (typeof projectOrId === 'object' && projectOrId !== null) {
    const urls = [
      projectOrId.cover_image_url,
      ...(Array.isArray(projectOrId.gallery_urls) ? projectOrId.gallery_urls : [])
    ];
    pathsToRemove = urls.map(extractStoragePathFromUrl).filter(Boolean);
  }

  const { error } = await client.from('projects').delete().eq('id', id);
  if (error) throw new Error(error.message || 'Failed to delete project.');

  if (pathsToRemove.length > 0) {
    const { error: storageErr } = await client.storage.from(PORTFOLIO_BUCKET).remove(pathsToRemove);
    if (storageErr) {
      console.warn('Project deleted, but some storage files could not be removed:', storageErr.message);
    }
  }
}

export async function uploadPortfolioImage(file, folder = 'projects') {
  const client = ensureSupabase();
  validatePortfolioImageFile(file);

  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
  const safePath = `${folder}/${Date.now()}-${crypto.randomUUID()}.${ext}`;

  const { error: uploadError } = await client.storage
    .from(PORTFOLIO_BUCKET)
    .upload(safePath, file, {
      contentType: file.type,
      upsert: false
    });

  if (uploadError) {
    throw new Error(uploadError.message || 'Failed to upload image.');
  }

  const { data } = client.storage.from(PORTFOLIO_BUCKET).getPublicUrl(safePath);
  return { publicUrl: data.publicUrl, path: safePath };
}
