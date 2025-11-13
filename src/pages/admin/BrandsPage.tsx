import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/DataTable';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FileUploader } from '@/components/FileUploader';
import { toast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import api from '@/lib/api';
import { Brand } from '@/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const brandSchema = z.object({
  name: z.string().min(1, 'Brand name is required'),
  description: z.string().optional(),
});

type BrandFormData = z.infer<typeof brandSchema>;

const BrandsPage = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [brandToDelete, setBrandToDelete] = useState<Brand | null>(null);
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [logoPublicId, setLogoPublicId] = useState<string>('');
  const queryClient = useQueryClient();

  const { data: brands, isLoading } = useQuery({
    queryKey: ['brands'],
    queryFn: async () => {
      const response = await api.brands.getAll();
      return response.data;
    },
  });

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<BrandFormData>({
    resolver: zodResolver(brandSchema),
  });

  const createMutation = useMutation({
    mutationFn: (data: BrandFormData & { logoUrl?: string; logoPublicId?: string }) => 
      api.brands.create({
        name: data.name,
        description: data.description,
        logoUrl: data.logoUrl,
        logoPublicId: data.logoPublicId,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brands'] });
      toast({ title: 'Brand created successfully' });
      handleCloseDialog();
    },
    onError: () => {
      toast({ title: 'Failed to create brand', variant: 'destructive' });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...data }: { id: string; name?: string; description?: string; logoUrl?: string; logoPublicId?: string }) => {
      const response = await api.brands.update(id, data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brands'] });
      toast({ title: 'Brand updated successfully' });
      handleCloseDialog();
    },
    onError: () => {
      toast({ title: 'Failed to update brand', variant: 'destructive' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await api.brands.delete(id);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brands'] });
      toast({ title: 'Brand deleted successfully' });
      setDeleteDialogOpen(false);
      setBrandToDelete(null);
    },
    onError: () => {
      toast({ title: 'Failed to delete brand', variant: 'destructive' });
    },
  });

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingBrand(null);
    setLogoUrl('');
    setLogoPublicId('');
    reset();
  };

  const handleEdit = (brand: Brand) => {
    setEditingBrand(brand);
    setValue('name', brand.name);
    setValue('description', brand.description || '');
    setLogoUrl(brand.logoUrl || '');
    setLogoPublicId(brand.logoPublicId || '');
    setDialogOpen(true);
  };

  const handleDelete = (brand: Brand) => {
    setBrandToDelete(brand);
    setDeleteDialogOpen(true);
  };

  const onSubmit = (data: BrandFormData) => {
    const payload = {
      ...data,
      logoUrl: logoUrl || undefined,
      logoPublicId: logoPublicId || undefined,
    };

    if (editingBrand) {
      updateMutation.mutate({ id: editingBrand.id, ...payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const columns = [
    {
      header: 'Logo',
      accessor: (row: Brand) => (
        row.logoUrl ? (
          <img src={row.logoUrl} alt={row.name} className="h-10 w-10 object-contain rounded" />
        ) : (
          <div className="h-10 w-10 bg-muted rounded flex items-center justify-center text-xs">
            No logo
          </div>
        )
      ),
    },
    { header: 'Name', accessor: 'name' as keyof Brand },
    { header: 'Description', accessor: 'description' as keyof Brand },
    {
      header: 'Actions',
      accessor: (row: Brand) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => handleEdit(row)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleDelete(row)}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Brands
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-2">Manage ice cream brands</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              size="lg"
              className="gap-2 shadow-lg hover:shadow-xl transition-all"
              onClick={() => {
                setEditingBrand(null);
                reset();
                setLogoUrl('');
                setLogoPublicId('');
              }}
            >
              <Plus className="h-5 w-5" />
              Add Brand
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader className="pb-4 border-b">
              <DialogTitle className="text-2xl font-bold">
                {editingBrand ? '✏️ Edit Brand' : '✨ Create New Brand'}
              </DialogTitle>
              <DialogDescription className="text-base">
                {editingBrand ? 'Update brand information' : 'Add a new ice cream brand to your catalog'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pt-4">
              <div className="space-y-3">
                <Label htmlFor="name" className="text-base font-semibold">Brand Name *</Label>
                <Input 
                  id="name" 
                  {...register('name')} 
                  className="h-12 text-base"
                  placeholder="e.g., Ben & Jerry's"
                />
                {errors.name && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <span>⚠️</span> {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <Label htmlFor="description" className="text-base font-semibold">Description</Label>
                <Textarea 
                  id="description" 
                  {...register('description')} 
                  rows={4}
                  className="text-base resize-none"
                  placeholder="Brief description of the brand..."
                />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">Brand Logo</Label>
                <div className="p-4 border-2 border-dashed rounded-xl bg-muted/30">
                  <FileUploader
                    onUploadComplete={(url, publicId) => {
                      setLogoUrl(url);
                      setLogoPublicId(publicId || '');
                    }}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={handleCloseDialog}
                  className="h-11 px-6"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="h-11 px-8 shadow-lg"
                >
                  {createMutation.isPending || updateMutation.isPending ? (
                    <>
                      <span className="animate-spin mr-2">⏳</span>
                      {editingBrand ? 'Updating...' : 'Creating...'}
                    </>
                  ) : (
                    <>
                      {editingBrand ? '✓ Update Brand' : '✨ Create Brand'}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading brands...</div>
      ) : (
        <DataTable
          data={brands || []}
          columns={columns}
          keyExtractor={(row) => row.id}
          emptyMessage="No brands found. Create your first brand to get started."
        />
      )}

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the brand "{brandToDelete?.name}". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => brandToDelete && deleteMutation.mutate(brandToDelete.id)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default BrandsPage;
