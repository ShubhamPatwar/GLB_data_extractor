import { Model3D } from '@/types/model';

export function generateTypeScriptCode(models: Model3D[]): string {
  const modelsCode = models.map((model) => {
    return `  {
    id: '${model.id}',
    name: '${escapeString(model.name)}',
    slug: '${model.slug}',
    price: ${model.price},
    category: '${model.category}',
    description: '${escapeString(model.description)}',
    shortDescription: '${escapeString(model.shortDescription)}',
    thumbnail: '${model.thumbnail}',
    images: [
      '${model.images[0] || ''}',
      '${model.images[1] || ''}',
      '${model.images[2] || ''}',
    ],
    modelUrl: '${model.modelUrl}',
    techDetails: {
      format: '${escapeString(model.techDetails.format)}',
      polyCount: '${escapeString(model.techDetails.polyCount)}',
      textures: '${escapeString(model.techDetails.textures)}',
      fileSize: '${escapeString(model.techDetails.fileSize)}',
    },
  }`;
  });

  return `export const models = [
${modelsCode.join(',\n')}
];
`;
}

function escapeString(str: string): string {
  return str.replace(/'/g, "\\'").replace(/\n/g, '\\n');
}

export function downloadAsFile(content: string, filename: string) {
  const blob = new Blob([content], { type: 'text/typescript' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}
