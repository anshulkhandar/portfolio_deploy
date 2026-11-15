export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function fetchProjects() {
  try {
    const res = await fetch(`${API_URL}/projects`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('Failed to fetch projects');
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function fetchSkills() {
  try {
    const res = await fetch(`${API_URL}/skills`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('Failed to fetch skills');
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function fetchExperience() {
  try {
    const res = await fetch(`${API_URL}/experience`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('Failed to fetch experience');
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function fetchEducation() {
  try {
    const res = await fetch(`${API_URL}/education`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('Failed to fetch education');
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function fetchGallery() {
  try {
    const res = await fetch(`${API_URL}/gallery`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('Failed to fetch gallery');
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

