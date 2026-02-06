import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CATEGORIES, Model3D } from '@/types/model';
import { slugify } from '@/utils/slugify';
import { Upload, Loader2 } from 'lucide-react';

interface ModelFormProps {
  onSubmit: (model: Omit<Model3D, 'id' | 'createdAt'>) => void;
}

export function ModelForm({ onSubmit }: ModelFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    price: '',
    category: '',
    description: '',
    shortDescription: '',
    thumbnail: '',
    image1: '',
    image2: '',
    image3: '',
    modelUrl: '',
    format: 'GLB, FBX',
    polyCount: '',
    textures: '',
    fileSize: '',
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      slug: slugify(prev.name),
    }));
  }, [formData.name]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const model: Omit<Model3D, 'id' | 'createdAt'> = {
        name: formData.name,
        slug: formData.slug,
        price: parseFloat(formData.price) || 0,
        category: formData.category,
        description: formData.description,
        shortDescription: formData.shortDescription,
        thumbnail: formData.thumbnail,
        images: [formData.image1, formData.image2, formData.image3].filter(Boolean),
        modelUrl: formData.modelUrl,
        techDetails: {
          format: formData.format,
          polyCount: formData.polyCount,
          textures: formData.textures,
          fileSize: formData.fileSize,
        },
      };

      onSubmit(model);

      // Reset form
      setFormData({
        name: '',
        slug: '',
        price: '',
        category: '',
        description: '',
        shortDescription: '',
        thumbnail: '',
        image1: '',
        image2: '',
        image3: '',
        modelUrl: '',
        format: 'GLB, FBX',
        polyCount: '',
        textures: '',
        fileSize: '',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Add New 3D Model
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Model Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="e.g., Mustang Car"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) => handleChange('slug', e.target.value)}
                placeholder="auto-generated-from-name"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Price ($)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => handleChange('price', e.target.value)}
                placeholder="10.99"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value) => handleChange('category', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Descriptions */}
          <div className="space-y-2">
            <Label htmlFor="shortDescription">Short Description</Label>
            <Input
              id="shortDescription"
              value={formData.shortDescription}
              onChange={(e) => handleChange('shortDescription', e.target.value)}
              placeholder="Brief tagline for the model"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Full Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Detailed description of the 3D model..."
              rows={3}
            />
          </div>

          {/* URLs */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              File URLs (Cloudinary)
            </h3>
            <div className="space-y-2">
              <Label htmlFor="modelUrl">Model URL (.glb)</Label>
              <Input
                id="modelUrl"
                value={formData.modelUrl}
                onChange={(e) => handleChange('modelUrl', e.target.value)}
                placeholder="https://res.cloudinary.com/.../model.glb"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="thumbnail">Thumbnail URL</Label>
              <Input
                id="thumbnail"
                value={formData.thumbnail}
                onChange={(e) => handleChange('thumbnail', e.target.value)}
                placeholder="https://res.cloudinary.com/.../thumb.jpg"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="image1">Preview Image 1</Label>
                <Input
                  id="image1"
                  value={formData.image1}
                  onChange={(e) => handleChange('image1', e.target.value)}
                  placeholder="Image URL"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image2">Preview Image 2</Label>
                <Input
                  id="image2"
                  value={formData.image2}
                  onChange={(e) => handleChange('image2', e.target.value)}
                  placeholder="Image URL"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image3">Preview Image 3</Label>
                <Input
                  id="image3"
                  value={formData.image3}
                  onChange={(e) => handleChange('image3', e.target.value)}
                  placeholder="Image URL"
                />
              </div>
            </div>
          </div>

          {/* Tech Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Technical Details
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="format">Format</Label>
                <Input
                  id="format"
                  value={formData.format}
                  onChange={(e) => handleChange('format', e.target.value)}
                  placeholder="GLB, FBX"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="polyCount">Poly Count</Label>
                <Input
                  id="polyCount"
                  value={formData.polyCount}
                  onChange={(e) => handleChange('polyCount', e.target.value)}
                  placeholder="2,500 tris"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="textures">Textures</Label>
                <Input
                  id="textures"
                  value={formData.textures}
                  onChange={(e) => handleChange('textures', e.target.value)}
                  placeholder="2K PBR"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fileSize">File Size</Label>
                <Input
                  id="fileSize"
                  value={formData.fileSize}
                  onChange={(e) => handleChange('fileSize', e.target.value)}
                  placeholder="20 MB"
                />
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Adding Model...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Add Model
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
