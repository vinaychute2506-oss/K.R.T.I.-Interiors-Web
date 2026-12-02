import React, { useState, useEffect, useCallback } from 'react';
import styles from './AdminPortfolio.module.scss';
import {
  PORTFOLIO_CATEGORIES,
  slugifyProjectTitle,
  fetchAllProjectsAdmin,
  saveProjectAdmin,
  deleteProjectAdmin,
  uploadPortfolioImage
} from '../../lib/portfolioApi';
import { Plus, Edit3, Trash2, Eye, EyeOff, X, AlertCircle, CheckCircle2 } from 'lucide-react';

const EMPTY_FORM = {
  id: null,
  title: '',
  slug: '',
  category: 'Residential',
  location: '',
  completion_date: '',
  description: '',
  cover_image_url: '',
  gallery_urls: [],
  is_featured: false,
  is_published: false,
  is_concept: false
};

const AdminPortfolio = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const data = await fetchAllProjectsAdmin();
      setProjects(data);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to load projects.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const handleTitleChange = (value) => {
    setForm((prev) => ({
      ...prev,
      title: value,
      slug: prev.id ? prev.slug : slugifyProjectTitle(value)
    }));
  };

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    setUploading(true);
    try {
      const { publicUrl } = await uploadPortfolioImage(file, 'covers');
      setForm((prev) => ({ ...prev, cover_image_url: publicUrl }));
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setErrorMsg('');
    setUploading(true);
    try {
      const urls = [];
      for (const f of files) {
        const { publicUrl } = await uploadPortfolioImage(f, 'gallery');
        urls.push(publicUrl);
      }
      setForm((prev) => ({
        ...prev,
        gallery_urls: [...prev.gallery_urls, ...urls]
      }));
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e, publishOverride = null) => {
    if (e) e.preventDefault();
    if (saving || uploading) return;
    setErrorMsg('');
    setSuccessMsg('');
    setSaving(true);

    try {
      const payload =
        publishOverride === null ? form : { ...form, is_published: publishOverride };
      await saveProjectAdmin(payload);
      setSuccessMsg(form.id ? 'Project updated successfully.' : 'Project created successfully.');
      setForm(EMPTY_FORM);
      await loadProjects();
    } catch (err) {
      setErrorMsg(err.message || 'Unable to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (proj) => {
    setErrorMsg('');
    setSuccessMsg('');
    setForm({
      id: proj.id,
      title: proj.title || '',
      slug: proj.slug || '',
      category: proj.category || 'Residential',
      location: proj.location || '',
      completion_date: proj.completion_date || '',
      description: proj.description || '',
      cover_image_url: proj.cover_image_url || '',
      gallery_urls: Array.isArray(proj.gallery_urls) ? proj.gallery_urls : [],
      is_featured: Boolean(proj.is_featured),
      is_published: Boolean(proj.is_published),
      is_concept: Boolean(proj.is_concept)
    });
  };

  const handleTogglePublish = async (proj) => {
    setErrorMsg('');
    setSuccessMsg('');
    try {
      await saveProjectAdmin({ ...proj, is_published: !proj.is_published });
      setSuccessMsg(`"${proj.title}" is now ${!proj.is_published ? 'Published' : 'Draft'}.`);
      await loadProjects();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleDelete = async (proj) => {
    if (!window.confirm(`Delete project "${proj.title}"? This action cannot be undone.`)) {
      return;
    }
    setErrorMsg('');
    setSuccessMsg('');
    try {
      await deleteProjectAdmin(proj);
      if (form.id === proj.id) setForm(EMPTY_FORM);
      setSuccessMsg(`Project "${proj.title}" deleted.`);
      await loadProjects();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div className={styles.portfolioWrap}>
      {/* LEFT: Create / Edit Project Form */}
      <div className={styles.panelCard}>
        <h2>{form.id ? 'Edit Project' : 'Add New Project'}</h2>
        <p className={styles.sub}>
          Upload approved project photography (JPEG, PNG, WebP — max 5 MB) and publish to the live portfolio.
        </p>

        {errorMsg && (
          <div className={`${styles.alert} ${styles.error}`}>
            <AlertCircle size={16} />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className={`${styles.alert} ${styles.success}`}>
            <CheckCircle2 size={16} />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={(e) => handleSave(e)}>
          <div className={styles.field}>
            <label htmlFor="proj-title">Project Title *</label>
            <input
              id="proj-title"
              type="text"
              required
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. Skyline Penthouse Residence"
            />
          </div>

          <div className={styles.formRow}>
            <div className={styles.field}>
              <label htmlFor="proj-slug">URL Slug *</label>
              <input
                id="proj-slug"
                type="text"
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="skyline-penthouse"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="proj-cat">Category *</label>
              <select
                id="proj-cat"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {PORTFOLIO_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.field}>
              <label htmlFor="proj-loc">Location</label>
              <input
                id="proj-loc"
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Mumbai, Maharashtra"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="proj-date">Completion Date</label>
              <input
                id="proj-date"
                type="date"
                value={form.completion_date}
                onChange={(e) => setForm({ ...form, completion_date: e.target.value })}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="proj-desc">Description</label>
            <textarea
              id="proj-desc"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Scope of work, materials, and architectural highlights..."
            />
          </div>

          {/* Cover Image */}
          <div className={styles.field}>
            <label htmlFor="proj-cover">Cover Image</label>
            <div className={styles.uploadBox}>
              <input
                id="proj-cover"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleCoverUpload}
                disabled={uploading}
              />
              {form.cover_image_url && (
                <div>
                  <img src={form.cover_image_url} alt="Cover preview" className={styles.previewImg} />
                  <button
                    type="button"
                    className={styles.iconBtn}
                    style={{ marginTop: '6px' }}
                    onClick={() => setForm({ ...form, cover_image_url: '' })}
                  >
                    Remove Cover
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Gallery Images */}
          <div className={styles.field}>
            <label htmlFor="proj-gallery">Gallery Images</label>
            <div className={styles.uploadBox}>
              <input
                id="proj-gallery"
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp"
                onChange={handleGalleryUpload}
                disabled={uploading}
              />
              {form.gallery_urls.length > 0 && (
                <div className={styles.galleryGrid}>
                  {form.gallery_urls.map((url, idx) => (
                    <div key={idx} className={styles.galleryThumb}>
                      <img src={url} alt={`Gallery ${idx + 1}`} />
                      <button
                        type="button"
                        aria-label="Remove gallery image"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            gallery_urls: prev.gallery_urls.filter((_, i) => i !== idx)
                          }))
                        }
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className={styles.checkRow}>
            <label>
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
              />
              Featured on Home
            </label>
            <label>
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
              />
              Published
            </label>
            <label>
              <input
                type="checkbox"
                checked={form.is_concept}
                onChange={(e) => setForm({ ...form, is_concept: e.target.checked })}
              />
              Concept / Demo Visual
            </label>
          </div>

          <div className={styles.formActions}>
            <button type="submit" disabled={saving || uploading} className="btn btn-primary">
              <Plus size={16} />
              <span>{saving ? 'Saving...' : uploading ? 'Uploading...' : form.id ? 'Save Changes' : 'Save Project'}</span>
            </button>
            {form.id && (
              <button
                type="button"
                className={styles.iconBtn}
                onClick={() => setForm(EMPTY_FORM)}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* RIGHT: Existing Projects List */}
      <div className={styles.panelCard}>
        <h2>Portfolio Projects ({projects.length})</h2>
        <p className={styles.sub}>
          When no published database projects exist, the public site safely shows the local concept showcase.
        </p>

        {loading ? (
          <p>Loading projects...</p>
        ) : projects.length === 0 ? (
          <p style={{ color: '#666' }}>No database projects created yet.</p>
        ) : (
          <div className={styles.projectList}>
            {projects.map((proj) => (
              <div key={proj.id} className={styles.projectItem}>
                <img
                  src={proj.cover_image_url || '/images/krti-commercial-office.jpg'}
                  alt={proj.title}
                  className={styles.thumb}
                />
                <div className={styles.itemInfo}>
                  <h4>{proj.title}</h4>
                  <div className={styles.meta}>
                    {proj.category} {proj.location ? `• ${proj.location}` : ''}
                  </div>
                  <div className={styles.badges}>
                    <span className={`${styles.badge} ${proj.is_published ? styles.published : styles.draft}`}>
                      {proj.is_published ? 'Published' : 'Draft'}
                    </span>
                    {proj.is_featured && (
                      <span className={`${styles.badge} ${styles.featured}`}>Featured</span>
                    )}
                    {proj.is_concept && <span className={styles.badge}>Concept</span>}
                  </div>
                </div>
                <div className={styles.itemActions}>
                  <button type="button" className={styles.iconBtn} onClick={() => handleEdit(proj)}>
                    <Edit3 size={14} /> Edit
                  </button>
                  <button type="button" className={styles.iconBtn} onClick={() => handleTogglePublish(proj)}>
                    {proj.is_published ? <EyeOff size={14} /> : <Eye size={14} />}
                    {proj.is_published ? 'Unpublish' : 'Publish'}
                  </button>
                  <button type="button" className={`${styles.iconBtn} ${styles.danger}`} onClick={() => handleDelete(proj)}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPortfolio;
