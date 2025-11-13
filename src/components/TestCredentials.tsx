import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, ShoppingBag } from 'lucide-react';

const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API === 'true';

export const TestCredentials = () => {
  if (!USE_MOCK_API) return null;

  return (
    <Card className="mt-4 border-dashed">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          <Badge variant="secondary">Test Mode</Badge>
          Demo Credentials
        </CardTitle>
        <CardDescription className="text-xs">
          Use these accounts to test the application
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-medium">
            <User className="w-3 h-3" />
            <span>Admin</span>
          </div>
          <div className="pl-5 text-muted-foreground">
            <div>admin@icecream.com</div>
            <div>admin123</div>
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-medium">
            <ShoppingBag className="w-3 h-3" />
            <span>Shopkeeper</span>
          </div>
          <div className="pl-5 text-muted-foreground">
            <div>shop@icecream.com</div>
            <div>shop123</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
