export const fetchReport = async (date, section, attempted) => {
  let path = `/api/report/${date}`;

  if (section !== 'ALL') path += `/section_${section.toLowerCase()}`;
  if (!attempted) path += '/not_attempted';

  const response = await fetch(path);
  if (!response.ok) throw new Error('Failed to fetch report');
  return response.json();
};