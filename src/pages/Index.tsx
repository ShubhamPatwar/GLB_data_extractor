import { useModels } from '@/hooks/useModels';
import { ModelForm } from '@/components/ModelForm';
import { ModelList } from '@/components/ModelList';
import { CodeExport } from '@/components/CodeExport';
import { Toaster } from 'sonner';
import { Package } from 'lucide-react';

const Index = () => {
  const { models, addModel, deleteModel, clearAll, isLoading } = useModels();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" richColors />
      
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-6 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Package className="h-8 w-8" />
            <div>
              <h1 className="text-2xl font-bold">3D Model Manager</h1>
              <p className="text-sm opacity-90">Manage your 3D assets and generate TypeScript code</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">{models.length}</p>
            <p className="text-sm opacity-90">Models</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        <ModelForm onSubmit={addModel} />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ModelList models={models} onDelete={deleteModel} />
          <CodeExport models={models} onClearAll={clearAll} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        <p>Upload your files to Cloudinary and paste the URLs above</p>
      </footer>
    </div>
  );
};

export default Index;
