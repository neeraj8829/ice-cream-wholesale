import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, Users, RefreshCw, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/DataTable';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import api from '@/lib/api';
import { Client } from '@/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';

const clientSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
});

type ClientFormData = z.infer<typeof clientSchema>;

// Generate password from name and email
const generatePassword = (name: string, email: string): string => {
  const namePart = name.split(' ')[0].toLowerCase();
  const emailPart = email.split('@')[0].slice(0, 3);
  const randomNum = Math.floor(Math.random() * 999);
  return `${namePart}${emailPart}${randomNum}`;
};

const ClientsPage = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<Client | null>(null);
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [passwordCopied, setPasswordCopied] = useState(false);
  const queryClient = useQueryClient();

  const { data: clients, isLoading } = useQuery({
    queryKey: ['clients'],
    queryFn: async () => {
      const response = await api.clients.getAll();
      return response.data;
    },
  });

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
  });

  const watchName = watch('name');
  const watchEmail = watch('email');

  // Auto-generate password when name or email changes (only for new clients)
  useEffect(() => {
    if (!editingClient && watchName && watchEmail && dialogOpen) {
      const password = generatePassword(watchName, watchEmail);
      setGeneratedPassword(password);
      setPasswordCopied(false);
    } else if (editingClient) {
      // Clear password when editing
      setGeneratedPassword('');
      setPasswordCopied(false);
    }
  }, [watchName, watchEmail, editingClient, dialogOpen]);

  const createMutation = useMutation({
    mutationFn: (data: ClientFormData) => 
      api.clients.create({
        name: data.name,
        email: data.email,
        phone: data.phone,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      toast({ title: 'Client created successfully' });
      handleCloseDialog();
    },
    onError: () => {
      toast({ title: 'Failed to create client', variant: 'destructive' });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...data }: { id: string; name?: string; email?: string; phone?: string }) => {
      const response = await api.clients.update(id, data);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      toast({ title: 'Client updated successfully' });
      handleCloseDialog();
    },
    onError: () => {
      toast({ title: 'Failed to update client', variant: 'destructive' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await api.clients.delete(id);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      toast({ title: 'Client deleted successfully' });
      setDeleteDialogOpen(false);
      setClientToDelete(null);
    },
    onError: () => {
      toast({ title: 'Failed to delete client', variant: 'destructive' });
    },
  });

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingClient(null);
    setGeneratedPassword('');
    setPasswordCopied(false);
    reset();
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(generatedPassword);
    setPasswordCopied(true);
    toast({ title: 'Password copied to clipboard!' });
    setTimeout(() => setPasswordCopied(false), 2000);
  };

  const regeneratePassword = () => {
    if (watchName && watchEmail) {
      const password = generatePassword(watchName, watchEmail);
      setGeneratedPassword(password);
      setPasswordCopied(false);
      toast({ title: 'New password generated' });
    }
  };

  const handleEdit = (client: Client) => {
    setEditingClient(client);
    setValue('name', client.name);
    setValue('email', client.email);
    setValue('phone', client.phone || '');
    setDialogOpen(true);
  };

  const handleDelete = (client: Client) => {
    setClientToDelete(client);
    setDeleteDialogOpen(true);
  };

  const onSubmit = (data: ClientFormData) => {
    if (editingClient) {
      updateMutation.mutate({ id: editingClient.id, ...data });
    } else {
      createMutation.mutate(data);
    }
  };

  const columns = [
    {
      header: 'Name',
      accessor: (row: Client) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Users className="h-5 w-5 text-primary" />
          </div>
          <span className="font-medium">{row.name}</span>
        </div>
      ),
    },
    { header: 'Email', accessor: 'email' as keyof Client },
    { 
      header: 'Phone', 
      accessor: (row: Client) => row.phone || '-'
    },
    {
      header: 'Joined',
      accessor: (row: Client) => format(new Date(row.createdAt), 'PP'),
    },
    {
      header: 'Actions',
      accessor: (row: Client) => (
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
            Clients
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-2">Manage shopkeeper accounts</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              size="lg"
              className="gap-2 shadow-lg hover:shadow-xl transition-all"
              onClick={() => {
                setEditingClient(null);
                setGeneratedPassword('');
                setPasswordCopied(false);
                reset();
                setDialogOpen(true);
              }}
            >
              <Plus className="h-5 w-5" />
              Add Client
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader className="pb-4 border-b">
              <DialogTitle className="text-2xl font-bold">
                {editingClient ? '✏️ Edit Client' : '👤 Create New Client'}
              </DialogTitle>
              <DialogDescription className="text-base">
                {editingClient ? 'Update client information' : 'Add a new shopkeeper to your system'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pt-4">
              <div className="space-y-3">
                <Label htmlFor="name" className="text-base font-semibold">Full Name *</Label>
                <Input 
                  id="name" 
                  {...register('name')}
                  className="h-12 text-base"
                  placeholder="e.g., John Doe"
                />
                {errors.name && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <span>⚠️</span> {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <Label htmlFor="email" className="text-base font-semibold">Email Address *</Label>
                <Input 
                  id="email" 
                  type="email" 
                  {...register('email')}
                  className="h-12 text-base"
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <span>⚠️</span> {errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <Label htmlFor="phone" className="text-base font-semibold">Phone Number</Label>
                <Input 
                  id="phone" 
                  type="tel" 
                  {...register('phone')} 
                  placeholder="+1-555-0123"
                  className="h-12 text-base"
                />
                {errors.phone && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <span>⚠️</span> {errors.phone.message}
                  </p>
                )}
              </div>

              {!editingClient && generatedPassword && (
                <div className="space-y-3 p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border-2 border-primary/20">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                      <span>🔑</span>
                    </div>
                    <Label className="text-base font-semibold">Auto-Generated Password</Label>
                  </div>
                  <div className="flex gap-2">
                    <Input 
                      value={generatedPassword} 
                      readOnly 
                      className="font-mono bg-background h-12 text-base"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={copyPassword}
                      className="h-12 w-12"
                    >
                      {passwordCopied ? (
                        <Check className="h-5 w-5 text-green-600" />
                      ) : (
                        <Copy className="h-5 w-5" />
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={regeneratePassword}
                      className="h-12 w-12"
                    >
                      <RefreshCw className="h-5 w-5" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <span>💡</span>
                    <span>Save this password! Share it with the client for their first login.</span>
                  </p>
                </div>
              )}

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
                      {editingClient ? 'Updating...' : 'Creating...'}
                    </>
                  ) : (
                    <>
                      {editingClient ? '✓ Update Client' : '✨ Create Client'}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading clients...</div>
      ) : (
        <DataTable
          data={clients || []}
          columns={columns}
          keyExtractor={(row) => row.id}
          emptyMessage="No clients found. Create your first client to get started."
        />
      )}

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the client "{clientToDelete?.name}". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => clientToDelete && deleteMutation.mutate(clientToDelete.id)}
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

export default ClientsPage;
