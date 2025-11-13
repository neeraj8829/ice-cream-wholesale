import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Package, ShoppingBag, Users, DollarSign } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import api from '@/lib/api';

const AdminDashboard = () => {
  const { data: monthlySales } = useQuery({
    queryKey: ['monthly-sales'],
    queryFn: async () => {
      const response = await api.reports.getMonthlySales();
      return response.data;
    },
  });

  const { data: topSKUs } = useQuery({
    queryKey: ['top-skus'],
    queryFn: async () => {
      const response = await api.reports.getTopSKUs({ limit: 5 });
      return response.data;
    },
  });

  const { data: revenueByClient } = useQuery({
    queryKey: ['revenue-by-client'],
    queryFn: async () => {
      const response = await api.reports.getRevenueByClient();
      return response.data;
    },
  });

  // Calculate totals
  const totalRevenue = monthlySales?.reduce((acc: number, item: any) => acc + item.sales, 0) || 0;
  const totalOrders = monthlySales?.reduce((acc: number, item: any) => acc + item.orders, 0) || 0;

  const stats = [
    {
      title: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      description: 'Total revenue this year',
    },
    {
      title: 'Total Orders',
      value: totalOrders,
      icon: ShoppingBag,
      description: 'Orders processed',
    },
    {
      title: 'Active Clients',
      value: revenueByClient?.length || 0,
      icon: Users,
      description: 'Registered shopkeepers',
    },
    {
      title: 'Top Products',
      value: topSKUs?.length || 0,
      icon: Package,
      description: 'Best-selling items',
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-2">
            Overview of your ice cream wholesale business
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={stat.title} className="border-2 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative">
              <CardTitle className="text-sm font-semibold text-muted-foreground">{stat.title}</CardTitle>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
            </CardHeader>
            <CardContent className="relative">
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Monthly Sales Chart */}
      <Card className="border-2 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 border-b">
          <CardTitle className="text-2xl">Monthly Sales Performance</CardTitle>
          <CardDescription className="text-base">Revenue and order trends over time</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={monthlySales || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" />
              <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }} 
              />
              <Legend />
              <Bar yAxisId="left" dataKey="sales" fill="hsl(var(--primary))" name="Revenue ($)" radius={[8, 8, 0, 0]} />
              <Bar yAxisId="right" dataKey="orders" fill="hsl(var(--accent))" name="Orders" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top SKUs and Revenue by Client */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2">
        <Card className="border-2 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 border-b">
            <CardTitle className="text-xl">Top Products</CardTitle>
            <CardDescription>Best-selling SKUs</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {topSKUs?.map((sku: any, index: number) => (
                <div key={sku.sku} className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-all hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold text-primary-foreground shadow-lg">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold">{sku.productName}</p>
                      <p className="text-sm text-muted-foreground">SKU: {sku.sku}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">${sku.revenue.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">{sku.totalSold} sold</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 border-b">
            <CardTitle className="text-xl">Revenue by Client</CardTitle>
            <CardDescription>Top spending customers</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {revenueByClient?.slice(0, 5).map((client: any, index: number) => (
                <div key={client.clientId} className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-all hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">{client.clientName}</p>
                      <p className="text-sm text-muted-foreground">
                        {client.orderCount} orders
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-primary">${client.totalRevenue.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
